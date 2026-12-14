# banner.jao.life

The EAS strip from the bottom of [jao.life](https://jao.life). It holds the Android deadline notice. This repo is only for that strip.

- `banner.js` — the strip. A page fills a `[data-banner]` slot with it.
- `CNAME` — the custom domain.

## Embed

The page calls the strip after its load event, so the strip does not block the page.

```html
<div data-banner></div>
<script>
  window.addEventListener('load', function () {
    var script = document.createElement('script');
    script.src = 'https://banner.jao.life/banner.js?v=2';
    script.async = true;
    document.body.appendChild(script);
  });
</script>
```

The slot must sit at the bottom edge, in a fixed container. The × hides the strip and remembers the choice in `localStorage` under `jao-eas-hidden`.
