# banner.jao.life

The EAS strip from the bottom of [jao.life](https://jao.life). It holds the Android deadline notice, which rolls across the strip. This repo is only for that strip.

- `banner.js` — the strip. It adds itself to the bottom of the page.
- `manifest.webmanifest` — adds the page to a phone home screen and opens it full screen.
- `_includes/head-custom.html` — links the tab icon, Apple touch icon and web manifest in the GitHub Pages page.
- `404.html` — the shared not-found page.
- `CNAME` — the custom domain.

## Embed

Add the shared stylesheet link and one script tag. The script does not block the page.

```html
<link rel="stylesheet" href="https://css.jao.life/kernel.css">
<script src="https://banner.jao.life/banner.js" async></script>
```

The strip gets its styles from single-purpose classes in the shared stylesheet, with colon responsive classes such as `max-w-240:gap-strip` and `motion-reduce:text`. The strip goes into the page's `.dock` when there is one, so it sits under the tip card. Without a dock it gets a fixed holder at the bottom. The × hides the strip for the current view. On jao.life, the service worker clears that saved choice at the start of each visit, so the strip shows again.

The tab icon and app icons are in the `media` repo, served at `media.jao.life`, at `banner/`. The SVG tab icon follows the light or dark setting of the device; the app icons stay black on white.
