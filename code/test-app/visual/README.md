# Test app visual regression

The roster in [matrix.ts](./matrix.ts) covers 43 component families on Chromium, Firefox and WebKit. Each engine captures 172 light and dark states at 390 × 844 and 1100 × 900. Accordion expands the shared Collapsible trigger and content. Avatar renders a monochrome mark with theme-aware ink. Image uses an embedded PNG with off-center color bands to expose cropping. The browser uses DPR 1, reduced motion, en-US and UTC, and the page is painted with the theme background. The spec waits for fonts and images, drives component state, then compares the entire viewport with a maximum differing pixel ratio of 0.001.

From the repository root on macOS 26 arm64, use the Playwright version in the lockfile. Build the workspace packages before starting the test app on a fresh checkout.

```sh
bun install --frozen-lockfile
bun run build
npx --no-install playwright install chromium firefox webkit
bun run gates w09-visual
```

To create the first reviewed set on the Mac or refresh it after an intentional design change, run the explicit update and compare again.

```sh
npx --no-install playwright test --config code/test-app/visual/playwright.config.ts --update-snapshots=all
bun run gates w09-visual
```

For one case, append `--project=chromium --grep 'Button-dark-phone$'` to the update command. On a Chromium-only machine set `W09_CHROMIUM_ONLY=1` to select headless Chromium. A restricted run reports pending Firefox and WebKit comparisons. Review the changed PNGs under `baselines/darwin/<engine>` before accepting the update. The normal gate requires every expected filename and viewport, rejects unreferenced baselines, and disables snapshot writes. CI compares on macOS and uploads expected, actual and diff images from `code/test-app/test-results/w09-visual` on failure. On Linux, W09 checks the Mac baseline roster. The W07 Playwright job compares Linux screenshots against `baselines/linux/<engine>` in its pinned browser image.

`bun test ./code/test-app/visual/self-test.test.ts` removes a required WebKit baseline and changes the pixels in a temporary image to verify both failures and the diff artifact.
