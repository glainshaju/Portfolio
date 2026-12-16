# Glain Shaju: Portfolio

Dark, responsive developer portfolio built with plain HTML, CSS and JavaScript (no frameworks, no build step).

## Structure
```
index.html
css/style.css
js/script.js
assets/images/profile.webp
assets/resume.pdf   <- add your own
```

## Run locally
Open `index.html` in a browser. For the live GitHub repository list, use a local server if your browser blocks it:
`python -m http.server 8000` then visit http://localhost:8000

## Update content (all in `js/script.js`)
- **Skills:** edit the `skills` array.
- **Projects:** copy a block in `projects`. Use filters `"C++"`, `"Python"` or `"Web Development"`. Add `demo` only for a real live demo and `image` for a screenshot (put it in `assets/images/`).
- **Certificates:** add objects to `certificates`; placeholders disappear automatically.
- **Email:** replace `your.email@example.com` in `index.html` and `CONFIG.fallbackEmail`.
- **Resume:** save your PDF as `assets/resume.pdf`, then set `resumeReady: true` in `CONFIG`.

## Contact form setup
Browsers can't send email without a service. Create a free form at formspree.io (or similar), then paste its URL into `CONFIG.formEndpoint`. Until then, the form validates and opens the visitor's email app; it never shows a fake "sent" message.

## Deploy on GitHub Pages
1. Create a repository (e.g. `portfolio`) and upload all files, keeping the folder layout, with `index.html` at the root.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
4. After a minute your site is live at `https://glainshaju.github.io/portfolio/`.
