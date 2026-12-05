#!/bin/bash
set -euo pipefail
case ${1:-} in w09|w10|w12) ;; *) echo "Expected w09, w10 or w12" >&2; exit 2 ;; esac

# The guest filesystem lives on the Studio's private Linux VM disk.
socket="$HOME/.config/colima/a107/docker.sock"
export DOCKER_HOST="${DOCKER_HOST:-unix://$socket}"
if [[ "$DOCKER_HOST" != "unix://$socket" || ! -S "$socket" ]]; then
  echo "Expected the Studio's private Linux socket." >&2
  exit 1
fi

# Export the checked-out bytes with one commit of credential-free Git history.
workspace=$(git rev-parse --show-toplevel)
revision=$(git rev-parse --verify HEAD)
metadata=$(mktemp -d "${RUNNER_TEMP:-$TMPDIR}/studio-browser-git.XXXXXX")
trap 'rm -rf "$metadata"' EXIT
(
  unset GIT_INDEX_FILE
  git init --quiet --template= "$metadata"
  git -C "$metadata" -c gc.auto=0 fetch --quiet --depth=1 --no-tags --no-recurse-submodules --no-write-fetch-head "$workspace" "$revision"
  git -C "$metadata" -c core.logAllRefUpdates=false update-ref --no-deref HEAD "$revision"
)

# Playwright 1.65.2 on Ubuntu 24.04.
image=mcr.microsoft.com/playwright@sha256:d25b33f3d4d72b7cdc149823ebe8ced8df5d9cd2ceb543cfc92e1bfac071d2e5
COPYFILE_DISABLE=1 tar -cf "$metadata/history.tar" -C "$metadata" .git
git ls-files -z | COPYFILE_DISABLE=1 tar --null -T - -cf - "@$metadata/history.tar" |
  docker --host "$DOCKER_HOST" run --rm --init -i --platform linux/arm64 --shm-size=1g \
    --env CI=true --workdir /workspace "$image" bash -euo pipefail -c '
      tar --no-same-owner -xf -
      test "$(git rev-parse HEAD)" = "$2"
      test "$(git rev-list --count HEAD)" = 1
      test -z "$(git remote)"
      git read-tree HEAD
      sed -i "s|http://azure.ports.ubuntu.com/|https://ports.ubuntu.com/|" /etc/apt/sources.list.d/ubuntu.sources
      apt-get update -qq
      apt-get install -y -qq ripgrep unzip
      version=$(cat .node-version)
      manager=$(node -p "require(\"./package.json\").packageManager")
      npm install --prefix /toolchain --no-audit --no-fund "node@$version" "$manager"
      export PATH="/toolchain/node_modules/.bin:$PATH"
      test "$(node --version)" = "v$version"
      test "bun@$(bun --version)" = "$manager"
      bun install --frozen-lockfile --ignore-scripts
      bun run build:js
      bun install --frozen-lockfile
      bunx --no-install playwright install chromium firefox webkit
      case "$1" in
        w09) bun run gates:w09 ;;
        w10) bun run gates:w10:web ;;
        w12) W12_LANE=web W12_HOST_BROWSERS=1 bun run gates:w12 ;;
      esac
    ' studio-browser "$1" "$revision"
