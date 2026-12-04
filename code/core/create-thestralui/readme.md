# `create-thestralui`

Create a standalone project from either starter.

| Template | Project | Development command |
| --- | --- | --- |
| `remix` | React Router with Vite | `bun run dev` |
| `expo-next` | Expo for iOS, Android, and web, plus Next.js App Router SSR and a shared ThestralUI package | `bun run dev:expo` or `bun run dev:next` |

From a ThestralUI checkout, run:

```sh
bun run create my-app --template expo-next --skip-install
```

With the CLI installed, use `create-thestralui my-app --template expo-next --skip-install`. Omitting the project name or template opens the corresponding prompt.

`--skip-install` writes the project and defers dependency installation. Once your registry provides `thestralui` and the `@thestralui/*` packages, run `bun install` in the generated project. For the Expo and Next starter, see [setup, build, and smoke tests](../../starters/monorepos/expo-next/README.md).

The CLI copies the selected starter from `main` at `https://github.com/thestralui/ThestralUI.git`. Set `THESTRALUI_STARTER_SOURCE` to an alternative Git URL or local repository path and `THESTRALUI_STARTER_REF` to a branch, tag, or commit. An alternative source needs the starter files, referenced workspace manifests, and any native patches at the same paths. The CLI reads library versions from that ref and preserves links between the generated project's workspaces.

## Contributing

Run `bun run test` in `code/core/create-thestralui` to build the CLI and exercise it against a temporary local Git repository. Run `bun run test:expo-next` for the standalone production build and browser smoke. This suite installs packed workspace libraries plus public dependencies and needs the pinned Playwright Chromium headless shell.
