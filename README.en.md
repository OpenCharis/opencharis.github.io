[Español](README.md) · **English**

# Charis

[Website](https://opencharis.github.io/en/) · [Manifesto](https://opencharis.github.io/en/manifesto.html) · [Design system](https://opencharis.github.io/en/design.html) · [Contribute](https://github.com/OpenCharis/.github/blob/main/CONTRIBUTING.md#english)

We build free, open-source Christian apps to help people pray, read the Bible and serve others. Two are ready to try in beta: [Kairós](https://opencharis.github.io/kairos/#/en/home), a Bible atlas ([source](https://github.com/OpenCharis/kairos/blob/main/README.en.md)), and [Ebenezer](https://opencharis.github.io/ebenezer/#/en), a prayer journal ([source](https://github.com/OpenCharis/ebenezer/blob/main/README.en.md)). Two more proposals are under consideration. [Share a need in your community](https://github.com/OpenCharis/.github/issues/new) without including private information.

## Development

You can open `docs/index.html` directly. To regenerate the pages, use Node.js 22 or later from the repository root. There are no packages to install.

```sh
node tests/check.mjs
```

The command runs `src/build.mjs`, compares the structure of both translations and checks internal links, fragments and local assets. Commit the generated HTML alongside the sources. GitHub Pages serves `docs/` from `main`.

- Edit `src/es.json` and `src/en.json` together. Keep the manifesto copies in `src/` aligned with [the organization’s text](https://github.com/OpenCharis/.github/blob/main/MANIFESTO.md).
- The templates live in `src/build.mjs`. Drawings and icons come from `src/art.mjs`. Site-specific styles live in `docs/assets/site.css`.
- Review each page in Spanish and English using a keyboard, zoom and a small screen. Check the menu, focus and language switcher. See [AGENTS.md](AGENTS.md#english).

## Engineering principles for Charis

1. Start with a real need and the simplest maintainable solution. The site serves static HTML and CSS, works without JavaScript and loads local assets.
2. Avoid collecting unnecessary data. This site sets no cookies and runs no trackers or forms of its own. Suggestions are public on GitHub. [GitHub Pages logs IP addresses for security](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages).
3. Design for keyboards, screen readers and slow connections. Include Spanish and English from the start. Check the rights for the specific edition before including biblical text. Here, we link to the passages.
4. Document how to test each project, what data it handles and which license covers each part. Future apps will choose their licenses in their own repositories.

## Reusing the design system

Copy [system.css](docs/assets/system.css) alongside the [fonts](docs/assets/fonts/) folder and its licenses. The stylesheet defines global defaults, colors, typography, spacing, focus states and components such as `.button`, `.text-link`, `.actions` and `.card`. See the [visual guide](https://opencharis.github.io/en/design.html) for examples. Brand assets are managed separately.

## Licensing

The [MIT license](LICENSE) covers the website and component code. The Charis brand, its logos, olive tree illustration and editorial content are outside that license. The original artwork lives in [OpenCharis/brand](https://github.com/OpenCharis/brand/blob/main/README.en.md). The GitHub symbol identifies the link to that service. The WOFF2 fonts are distributed under their SIL Open Font Licenses for [Fraunces](docs/assets/fonts/Fraunces-OFL.txt) and [Inter](docs/assets/fonts/Inter-OFL.txt).

The symbols and screenshots in `docs/assets/kairos/` and `docs/assets/ebenezer/` come from [Kairós](https://github.com/OpenCharis/kairos/blob/main/NOTICE.en.md) and [Ebenezer](https://github.com/OpenCharis/ebenezer/blob/main/NOTICE.en.md) and retain their original terms. When releasing a new version of an app, update the APK link in `src/build.mjs` and its test.
