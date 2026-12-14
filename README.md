# banner.jao.life

The EAS strip from the bottom of [jao.life](https://jao.life). It holds the Android deadline notice, which rolls across the strip. This repo is only for that strip.

- `banner.js` — the strip. It adds itself to the bottom of the page.
- `CNAME` — the custom domain.

## Embed

Add one script tag. It does not block the page.

```html
<script src="https://banner.jao.life/banner.js?v=6" async></script>
```

The strip goes into the page's `.dock` when there is one, so it sits under the tip card. Without a dock it gets a fixed holder at the bottom. The × hides the strip for the current view. On jao.life, the service worker clears that saved choice at the start of each visit, so the strip shows again.
