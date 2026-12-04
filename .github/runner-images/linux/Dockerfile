FROM node:24.22.3-bookworm-slim@sha256:873f586f3794f52281bd039bf02c048a0be08fde619338f9941bad1eb6b34530 AS node
FROM ghcr.io/actions/actions-runner:2.338.2@sha256:6d0b2d80d80f143f77dcb676e50920100bbb547e39e883454d57f45ab8c31300

USER root
COPY --from=node /usr/local/ /usr/local/
RUN sed -i 's|^URIs: http://|URIs: https://|' /etc/apt/sources.list.d/ubuntu.sources \
    && apt-get update -o APT::Update::Error-Mode=any && apt-get install -y --no-install-recommends \
      build-essential ca-certificates curl file gh git jq python3 python3-pip python3-venv \
      ripgrep rustup unzip xz-utils zip zstd \
    && npx --yes --package=playwright@1.65.2 playwright install-deps chromium firefox webkit \
    && rm -rf /var/lib/apt/lists/* /root/.npm

ENV BUN_INSTALL_CACHE_DIR=/home/runner/.bun/install/cache \
    npm_config_cache=/home/runner/.npm \
    PLAYWRIGHT_BROWSERS_PATH=/home/runner/.cache/ms-playwright \
    PLAYWRIGHT_SKIP_BROWSER_GC=1 \
    TURBO_CACHE_DIR=/home/runner/.cache/turbo \
    CARGO_BUILD_JOBS=2 \
    CMAKE_BUILD_PARALLEL_LEVEL=2 \
    MAKEFLAGS=-j2

USER runner
RUN mkdir -p "$BUN_INSTALL_CACHE_DIR" "$npm_config_cache" "$PLAYWRIGHT_BROWSERS_PATH" "$TURBO_CACHE_DIR" \
    && python3 -m venv /home/runner/venv \
    && npx --yes --package=playwright@1.65.2 playwright install chromium firefox webkit

ENV PATH="/home/runner/venv/bin:/home/runner/.cargo/bin:${PATH}"
