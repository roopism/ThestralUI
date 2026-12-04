#!/usr/bin/env bash
set -euo pipefail

# Next writes mode-specific declarations into its project root when it starts.
fixture=$(mktemp -d "${TMPDIR:-/tmp}/thestralui-next-site.XXXXXX")
trap 'rm -rf "$fixture"' EXIT
trap 'exit 0' TERM INT
workspace=$(cd ../../.. && pwd)
tar --exclude=node_modules --exclude=.next --exclude=.thestralui --exclude=test-results \
  --exclude=thestralui.generated.css -cf - . | tar -xf - -C "$fixture"
ln -s "$workspace/node_modules" "$fixture/node_modules"
cd "$fixture"
NODE_ENV=development NEXT_TELEMETRY_DISABLED=1 node node_modules/next/dist/bin/next \
  dev --webpack --port "${PORT:-5005}"
