<div align="center">
  <picture width="572px">
    <source media="(prefers-color-scheme: dark)" srcset="https://github.com/roopism/thestralUI">
    <source media="(prefers-color-scheme: light)" srcset="https://github.com/roopism/thestralUI">
    <img alt="Shows a black logo in light color mode and a white one in dark color mode." src="https://github.com/roopism/thestralUI">
  </picture>
</div>

<h3 align="center">
  Style library, design system, composable components, and more.
</h3>

<h4 align="center">
  ThestralUI is a bunch of libraries for building UIs that share code across React and React Native.
</h4>

<br />

<div align="center">
  <img alt="NPM downloads" src="https://img.shields.io/npm/dw/@thestralui/core?logo=npm&label=NPM%20downloads&cacheSeconds=3600"/>
  <img alt="Commits per month" src="https://img.shields.io/github/commit-activity/m/thestralui/thestralui?label=Commits&logo=git" />
  <img alt="Discord users online" src="https://img.shields.io/discord/909986013848412191?logo=discord&label=Discord&cacheSeconds=3600" />
  <a href="https://gurubase.io/g/thestralui">
    <img alt="Gurubase" src="https://img.shields.io/badge/Gurubase-Ask%20ThestralUI%20Guru-006BFF" />
  </a>
</div>

<br />
<br />

- `@thestralui/core` - Universal style library for React.
- `@thestralui/static` - Optimizing compiler that works with `core` and `thestralui`.
- `thestralui` - UI kit that adapts to every platform.

<br />

**See [github.com/roopism/thestralUI](https://github.com/roopism/thestralUI) for documentation.**

ThestralUI lets you share more code between web and native apps without sacrificing the two things that typically suffer when you do: performance and code quality.

It does this with an optimizing compiler that outputs platform-specific optimizations - it turns styled components, even with complex logic or cross-module imports, into a simple `div` alongside atomic CSS on the web, or a View with its style objects hoisted on native.

The entirety of ThestralUI works at compile time and runtime, and can be set up gradually, with initial usage as simple as importing it and using the base views and styled function.

To install the private packages or generate a Remix starter, see [Installing ThestralUI in an app](./docs/reference/intro/installation.mdx) and the [starter CLI guide](./code/core/create-thestralui/readme.md).

The compiler optimizes most and ultimately flattens a majority of styled components. In the [~500px² responsive browser section](https://github.com/roopism/thestralUI) of the ThestralUI website, 49 of the 55 or so [inline styled components](https://github.com/roopism/thestralUI) are flattened to a `div`. The homepage gains nearly 15% on Lighthouse with the compiler on.

[Learn more on the website](https://github.com/roopism/thestralUI).

---

## Contributing

To contribute to ThestralUI reference the [contributing guide](https://github.com/roopism/thestralUI).

To contribute to documentation, see the docs source in `docs/reference/`.
