# banner.jao.life

The banner strip from the bottom of [jao.life](https://jao.life), in its own repository. It holds the Android deadline notice. The page at [banner.jao.life](https://banner.jao.life) also counts down to Christmas.

- `banner.js` — the strip. A page fills a `[data-banner]` slot with it.
- `index.html` — the countdown page at [banner.jao.life](https://banner.jao.life).
- `CNAME` — the custom domain.

## Embed

```html
<div data-banner></div>
<script src="https://banner.jao.life/banner.js?v=2" defer></script>
```

The slot must sit at the bottom edge, in a fixed container. The × hides the strip and remembers the choice in `localStorage` under `jao-eas-hidden`.
