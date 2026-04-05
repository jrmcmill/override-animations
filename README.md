# ACC Override Animation Explorer

This repository hosts a lightweight static site for poster companion use. It provides looping, consistent visual replays of truck override behavior for:

- Throttle override clusters (0 to 6)
- Braking override reasons (8 labels)

The page is optimized for both desktop and mobile, with a selector panel and an always-looping scenario animation.

## Local Preview

Open `index.html` directly in a browser, or run a local static server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## GitHub Pages Deployment

This repo includes a GitHub Actions workflow at `.github/workflows/pages.yml`.

1. Push the repository to GitHub.
2. In repository settings, under **Pages**, set source to **GitHub Actions**.
3. Push to `main` to trigger deployment.

The workflow publishes the root static files directly to GitHub Pages.

## File Layout

- `index.html` - app structure and controls
- `styles.css` - responsive UI styling
- `script.js` - reason definitions and animation engine
- `.github/workflows/pages.yml` - automatic GitHub Pages deployment
