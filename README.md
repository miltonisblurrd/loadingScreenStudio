# Home page loader (Webflow)

Full-screen overlay: the **% and bar animate to 100%** over a fixed time, **hold briefly**, then **fade out**. No real loading detection yet (easy to add later).

## Install

### Option A — Paste bundle (recommended)

1. **Site settings → Custom code → Head code**
2. Paste all of [`loader.html`](loader.html) (`<style>` + `<script>`)
3. **Publish**

### Option B — Load from GitHub via jsDelivr (auto-updates from `main`)

After you push this repo, Webflow **Head** can load the files from the CDN (same code as `main`):

**CSS (put above the script):**

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/miltonisblurrd/loadingScreenStudio@main/loader.css" />
```

**JS:**

```html
<script src="https://cdn.jsdelivr.net/gh/miltonisblurrd/loadingScreenStudio@main/loader.js"></script>
```

- **JS-only URL:** `https://cdn.jsdelivr.net/gh/miltonisblurrd/loadingScreenStudio@main/loader.js`
- **Raw GitHub (fallback):** `https://raw.githubusercontent.com/miltonisblurrd/loadingScreenStudio/main/loader.js`

jsDelivr may cache briefly; after a push, open  
`https://purge.jsdelivr.net/gh/miltonisblurrd/loadingScreenStudio@main/loader.js`  
once in a browser to purge the JS file (same path for `loader.css` if needed).

Turn off Webflow’s built-in **Page preloader** if you use it.

## Homepage only

Default: only runs when the path is in `HOME_PATHNAMES` (`'/'`, `'/index.html'`). Edit `RUN_ONLY_ON_HOME` / `HOME_PATHNAMES` in [`loader.js`](loader.js) or in the pasted script.

## `CONFIG` (`loader.js`)

| Key | Default | Role |
|-----|---------|------|
| `FILL_DURATION_MS` | `1800` | How long the bar takes to reach 100%. |
| `HOLD_AT_100_MS` | `250` | How long to stay on 100% before fading. |
| `FADE_MS` | `400` | Match `--hpl-fade-ms` in CSS. |

## Files

- [`loader.html`](loader.html) — paste into Webflow
- [`loader.css`](loader.css) — styles
- [`loader.js`](loader.js) — script (rebuild `loader.html` `<script>` after edits)
