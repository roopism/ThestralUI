# Expo and Next.js starter

This Bun workspace ships a field-notes app for iOS, Android, Expo web, and server-rendered Next.js. Open a note, edit its title in the sheet, submit with the keyboard, and switch the appearance. Edits and appearance overrides last for the current session.

## Run locally

Use Node 24.22.3 and Bun 1.4.4. Configure Bun to use a registry that serves `thestralui`, the `@thestralui/*` packages, and the public dependencies. Run these commands from the generated project.

```sh
bun install
bun run dev:next
```

Next serves the App Router page on port 19750. In a second terminal, run `bun run dev:expo`. Metro uses port 19751. Press `w` for Expo web. With Xcode or the Android SDK installed, use `bun run --cwd apps/expo ios` or `bun run --cwd apps/expo android` to build a native client.

## Share the design system

Edit `packages/design/config.ts` for themes, tokens, fonts, and strict style values. The v6 system fonts use the platform's installed faces. The shared list, detail view, and keyboard-aware edit sheet live in `packages/design/FieldNotes.tsx`.

Installation and the development commands generate the design stylesheet. After a config change, run `bun run generate:css`. Next imports the stylesheet in its root layout. Expo imports it in the web entry. Each production web build checks it against the shared config and fails if the file is missing, empty, or stale.

## Verify a release

```sh
bun run typecheck
bun run lint
bun run test
bun run build
bunx --no-install playwright install --only-shell chromium
bun run test:next
```

The build produces a Next server in `apps/next/.next`, an Expo website in `apps/expo/dist/web`, and an iOS JavaScript bundle in `apps/expo/dist/ios`. Start the production Next server with `bun run --cwd apps/next start`.

To exercise the native UI, install Maestro and build the app on a booted simulator or emulator. A release build embeds the JavaScript bundle.

```sh
bun run --cwd apps/expo ios --configuration Release
bun run test:expo
```

For Android, use `bun run --cwd apps/expo android --variant release` followed by the same flow. For store distribution, set your iOS bundle identifier and Android application ID in `apps/expo/app.json`, update the matching Maestro `appId`, and configure your iOS provisioning profile and Android release signing key. The CI APK uses development signing for emulator tests.

## CI

Commit the `bun.lock` produced by the first install. Set the repository variable `NPM_REGISTRY_URL` to your registry URL and the Actions secret `NPM_TOKEN` to a read-only package token if authentication is required. The workflow uses a frozen install, runs the release checks, and drives the Android release APK with Maestro on a headless emulator.

The Expo SDK and native modules are pinned together. The included patches provide the RN asset resolver entry point and the Expo Modules Core fix for Fabric view props. Recheck them when upgrading the native stack.
