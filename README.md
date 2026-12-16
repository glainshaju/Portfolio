# Glain Shaju | Personal Portfolio

A dark, responsive developer portfolio for **Glain Shaju**, BCA 1st-year student at Jain University, Kochi, and aspiring software developer. Built with plain **HTML, CSS and JavaScript**: no frameworks, no libraries, no build step.

**Links:** [GitHub](https://github.com/glainshaju) · [LinkedIn](https://www.linkedin.com/in/glain-shaju-68647738a)

## Features
- Premium dark theme with purple and orange accents, plus a light mode (your choice is remembered)
- Hero section with typing animation, profile photo, resume button and social links
- About, Skills, Projects, Education, Certifications and Contact sections
- Project cards with technology filters (All, C++, Python, Web Development)
- Live list of public repositories loaded from the GitHub API, with a fallback if it fails
- Contact form with validation and optional real submission through a form service
- Scroll reveal animations, active navigation highlighting, back-to-top button
- Responsive layout for mobile, tablet and desktop
- Accessibility: skip link, keyboard-friendly menu, ARIA labels, reduced-motion support
- SEO metadata, Open Graph tags and structured data

## Project structure
```
portfolio/
├── index.html              Page structure and SEO metadata
├── css/
│   └── style.css           Design tokens (colors), layout and responsive styles
├── js/
│   └── script.js           Settings, data, and all interactivity
├── assets/
│   ├── images/
│   │   └── profile.webp    Profile photo
│   └── resume.pdf          (add your own)
└── README.md
```

## Run locally
1. Download or clone the project.
2. Open `index.html` in any modern browser.

If the GitHub repository list doesn't load when opening the file directly, run a small local server instead:
```bash
python -m http.server 8000
```
Then visit http://localhost:8000.

## Customize
Most changes are made at the top of `js/script.js`.

| What | Where |
|------|-------|
| Skills | `skills` array |
| Projects | `projects` array. Copy an existing block to add one. Use filters `"C++"`, `"Python"` or `"Web Development"`. Add `demo` only when a real live demo exists, and `image` for a screenshot saved in `assets/images/`. |
| Certificates | `certificates` array. Placeholders disappear once you add real entries. |
| Typing text | `CONFIG.typingWords` |
| About text | The About section in `index.html` |
| Colors | CSS variables at the top of `css/style.css` |

### Add your email
Replace `your.email@example.com` in two places: the Contact section of `index.html` and `CONFIG.fallbackEmail` in `js/script.js`.

### Add your resume
1. Save your PDF as `assets/resume.pdf`.
2. In `js/script.js`, set `resumeReady: true` in `CONFIG`.

Until then, the Download Resume button shows a short "not uploaded yet" message instead of a broken download.

### Make the contact form send messages
A static website cannot send email by itself, so the form needs a form service.
1. Create a free form at [Formspree](https://formspree.io) (or a similar service).
2. Copy the form URL, for example `https://formspree.io/f/xxxxxxxx`.
3. Paste it into `CONFIG.formEndpoint` in `js/script.js`.

The success message only appears after the service confirms the message was received. Without an endpoint, the form validates the input and opens the visitor's email app. It never shows a fake "sent" message.

## Deploy on GitHub Pages
1. Create a new repository on GitHub, for example `portfolio`.
2. Upload all files, keeping the folder structure, with `index.html` at the root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
5. After about a minute, the site is live at `https://glainshaju.github.io/portfolio/`.

To use the address `https://glainshaju.github.io/` instead, name the repository `glainshaju.github.io`.

## Tested
Checked in headless Chrome: navigation links, active-section highlighting, dark/light toggle, project filters, back-to-top button, mobile menu, form validation, profile image loading, and no horizontal scrolling on a 390px-wide screen. Safari and Firefox have not been tested.

## Notes
- Everything shown on the site is genuine. Certificates and screenshots are clearly marked placeholders until real ones are added.
- Student Mark Analyzer is a C++ console app. See its [repository](https://github.com/glainshaju/Student_Mark_Analyzer).

© Glain Shaju
