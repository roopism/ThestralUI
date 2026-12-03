# `create-thestralui`

Create a standalone Remix web app with React Router, Vite and ThestralUI. From a ThestralUI checkout, run:

```sh
bun run create my-app --template remix --skip-install
```

With the CLI installed, use `create-thestralui my-app --template remix --skip-install`. Omitting the project name or template opens the corresponding prompt.

`--skip-install` writes the project and defers dependency installation. Once your private registry provides `thestralui` and the `@thestralui/*` packages, run:

```sh
cd my-app
bun install
bun run dev
```

The CLI copies `code/starters/remix` from `main` at `https://github.com/thestralui/ThestralUI.git`. Set `THESTRALUI_STARTER_SOURCE` to an alternative Git URL or local repository path and `THESTRALUI_STARTER_REF` to the branch, tag or commit to fetch.

An alternative source needs the same starter and workspace package paths. The CLI reads the versions of `thestralui`, `@thestralui/config`, and `@thestralui/vite-plugin` from their manifests at that ref.

## Contributing

Run `bun run test` in `code/core/create-thestralui` to build the CLI and exercise it against a temporary local Git repository.
