# Home page loader (Webflow)

Tiny full-screen overlay (`#hpl`): **% + bar ease to 100%** over **~1.8s**, **short hold**, **fade out**. No Google Fonts — uses **Webflow’s body font** (`inherit` + system fallbacks) so it doesn’t add a font request.

## Install

### Option A — Paste bundle

1. **Site settings → Custom code → Head code**
2. Paste all of [`loader.html`](loader.html) (`<style>` + `<script>`)
3. **Publish**

### Option B — jsDelivr (tracks `main`)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/miltonisblurrd/loadingScreenStudio@main/loader.css" />
<script src="https://cdn.jsdelivr.net/gh/miltonisblurrd/loadingScreenStudio@main/loader.js"></script>
```

Purge cache after a push: `https://purge.jsdelivr.net/gh/miltonisblurrd/loadingScreenStudio@main/loader.js`

Turn off Webflow’s **Page preloader** if you use it.

## Tuning (`loader.js` top)

| Variable | Default | Role |
|----------|---------|------|
| `FILL` | `1800` | ms to animate 1% → 100% |
| `HOLD` | `250` | ms to stay on 100% before fade |
| `FADE` | `400` | ms fade; match CSS `transition` on `#hpl` if you change it |

Home-only: path must be `/` or `/index.html` (trailing slashes stripped). Edit the `if (p !== '/' ...)` line to allow more paths or remove the check to run on every page.

## Singleton

`window.__HPL__` prevents double init on one page load. Full refresh clears it.

## Files

- [`loader.html`](loader.html) — Webflow paste bundle
- [`loader.css`](loader.css) / [`loader.js`](loader.js) — split + CDN targets
