# `create-thestralui`

Create a standalone Remix web app with React Router, Vite and ThestralUI. The CLI and the starter's ThestralUI packages use the private `@thestralui` scope. Third-party dependencies use the app's default registry.

In the directory where you will run npm, configure `.npmrc` using the [client template](./.npmrc.example). Set `NODE_AUTH_TOKEN` to a GitHub personal access token (classic) with `read:packages` and package read access. The starter also requires Git read access to `thestralui/ThestralUI`.

After the first release, run:

```sh
npm exec --package=@thestralui/create-thestralui -- create-thestralui my-app --template remix
```

From a ThestralUI checkout, you can also run:

```sh
bun run create my-app --template remix --skip-install
```

With the CLI installed, use `create-thestralui my-app --template remix --skip-install`. Omitting the project name or template opens the corresponding prompt.

`--skip-install` writes the project and defers dependency installation. The generated `.npmrc` reads the same token from the environment. The manifest installs `@thestralui/thestralui` under the import name `thestralui`. To install and start the app:

```sh
cd my-app
bun install
bun run dev
```

The released CLI copies `code/starters/remix` from its source commit at `https://github.com/thestralui/ThestralUI.git` and pins its ThestralUI dependencies to that release. The checkout CLI defaults to `main`. Set `THESTRALUI_STARTER_SOURCE` to an alternative Git URL or local repository path and `THESTRALUI_STARTER_REF` to the branch, tag or commit to fetch.

An alternative source needs the same starter and workspace package paths. The CLI reads the versions of `thestralui`, `@thestralui/config`, and `@thestralui/vite-plugin` from their manifests at that ref.

## Contributing

Run `bun run test` in `code/core/create-thestralui` to build the CLI and exercise it against a temporary local Git repository.
