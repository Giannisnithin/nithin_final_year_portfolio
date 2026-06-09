# Nithin A V — Static Portfolio (HTML/CSS/Bootstrap/JS)

A futuristic 3D portfolio built with vanilla HTML, CSS, Bootstrap 5, JavaScript, Three.js, and GSAP. No build step.

## Run locally
Just open `index.html` in a browser, **or** for best results serve it:

```bash
# Python
python3 -m http.server 8080
# or Node
npx serve .
```

Then visit http://localhost:8080

## Folder structure
```
portfolio-static/
├── index.html
├── css/style.css
├── js/
│   ├── three-hero.js   # Three.js floating chip + particles
│   └── main.js         # loader, nav, typewriter, reveals, counters, skills, contact
└── assets/
    └── resume.pdf      # replace with your real resume
```

## Customize
- **Resume**: drop `resume.pdf` into `assets/`
- **Certificate links**: edit the `href` on each `.cert-card` in `index.html`
- **Project links**: edit the `href` on each project's "View Details" button
- **Socials**: edit `href` on `.social-btn` elements
- **Email**: search/replace `nithin.av@example.com`

## Host on GitHub Pages
1. Push to a GitHub repo
2. Settings → Pages → Branch: `main` / folder: `/portfolio-static` (or move files to root)
3. Done.

## CDN libraries used
- Bootstrap 5.3
- Bootstrap Icons 1.11
- Google Fonts (Orbitron, Space Grotesk, JetBrains Mono)
- Three.js r128
- GSAP 3.12 + ScrollTrigger
