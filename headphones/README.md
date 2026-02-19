# Headphones Landing Page

A responsive, modern landing page for a headphones brand. Built with semantic HTML and vanilla CSS following best practices—no frameworks, no JavaScript (except for the hamburger menu).

---

## Features

- **Responsive design** — Adapts seamlessly to desktop and mobile (breakpoint at 480px)
- **Header & hero** — Full-screen hero with call-to-action
- **What we do** — Service showcase with custom icon font
- **Our results** — Stats section with CSS-drawn pentagon cards
- **Contact form** — Simple, accessible form with validation support
- **Footer** — Brand logo and social links
- **Animations** — Hover and scale effects on service and result items
- **Hamburger menu** — Mobile navigation for screens ≤480px

---

## Design Notes

- **Links** — Hover/active: `#FF6565`
- **Buttons** — Hover/active: `opacity: 0.9`
- **Max content width** — 1000px, centered
- **Fonts** — Source Sans Pro, Spin Cycle OT (download from project links if needed)

---

## Project Structure

```
headphones/
├── 0-index.html        # Header + Hero
├── 0-styles.css
├── 1-index.html        # + What we do
├── 1-styles.css
├── 2-index.html        # + Our results
├── 2-styles.css
├── 3-index.html        # + Contact form
├── 3-styles.css
├── 4-index.html        # + Footer (complete page)
├── 4-styles.css
├── 6-index.html        # Pentagon shapes (CSS only)
├── 6-styles.css
├── 7-index.html        # Animations
├── 7-styles.css
├── 8-index.html        # Hamburger menu (final)
├── 8-styles.css
├── 8-script.js
├── images/             # Assets
├── holberton_school-icon/  # Icon font (add from zip)
└── README.md
```

---

## Getting Started

1. **Clone the repo**  
   `git clone <repo-url>`  
   `cd alx_html_css/headphones`

2. **Add assets**  
   - Place `images/` (logo, backgrounds, social icons)  
   - Extract `holberton_school-icon.zip` and copy the `fonts/` folder into `holberton_school-icon/` (contains `.eot`, `.ttf`, `.woff`, `.svg`)

3. **Fonts**  
   - [Source Sans Pro](https://fonts.google.com/specimen/Source+Sans+Pro)  
   - Spin Cycle OT (from project)

4. **View the page**  
   Open `8-index.html` in a browser for the full experience (or any numbered file to see that step).

---

## Tasks Completed

| # | Description |
|---|-------------|
| 0 | Figma setup, README |
| 1 | Header & hero |
| 2 | What we do section |
| 3 | Our results section |
| 4 | Contact form |
| 5 | Footer |
| 6 | CSS pentagons (no image) |
| 7 | Animations on What we do & Our results |
| 8 | Hamburger menu (JavaScript) |

---

## License

© Headphones 2020 — ALX Front-End Program
