# DigiTransform India — Website

A production-grade, fully responsive 3-page React website.  
Built with **React 18 · React Router v6 · CSS Modules** — zero UI framework.

---

## Quick Start (macOS)

```bash
# 1. Install Node.js if you don't have it
brew install node        # requires Homebrew: brew.sh
# or download from: https://nodejs.org (LTS version)

# 2. Unzip and enter the project
cd ~/Downloads
unzip digitransform-india-responsive.zip
cd digitransform-india

# 3. Install dependencies (~1-2 min first time)
npm install

# 4. Start development server
npm start
# ➜ Opens http://localhost:3000 automatically

# 5. Build for production
npm run build
# ➜ Creates optimised /build folder ready to deploy
```

---

## Project Structure

```
src/
├── App.jsx                      # Router + lazy loading
├── index.js                     # Entry point
├── styles/
│   └── global.css               # ⭐ Design tokens, buttons, global styles
├── data/
│   └── siteData.js              # ⭐ ALL content lives here — edit this
├── hooks/
│   └── useInView.js             # Scroll animation + navbar scroll hooks
├── components/
│   ├── ui/
│   │   ├── AnimatedSection.jsx  # Scroll-triggered fade/slide wrapper
│   │   ├── CountUp.jsx          # Animated number counter
│   │   └── Icon.jsx             # Inline SVG icon system
│   ├── layout/
│   │   ├── Layout.jsx           # Page wrapper (Navbar + children + Footer)
│   │   ├── Navbar.jsx           # Sticky responsive nav + WhatsApp float
│   │   └── Footer.jsx           # Full footer with links + contact
│   └── home/                    # 11 homepage section components
│       ├── Hero.jsx
│       ├── StatsBar.jsx
│       ├── Problem.jsx
│       ├── ServicesOverview.jsx
│       ├── ServicesDetail.jsx
│       ├── WhyUs.jsx
│       ├── FeaturedWork.jsx
│       ├── CaseStudy.jsx
│       ├── Packages.jsx
│       ├── Testimonials.jsx
│       ├── About.jsx
│       └── CTABanner.jsx
└── pages/
    ├── Home.jsx                 # Page 1 — assembles all home sections
    ├── Work.jsx                 # Page 2 — portfolio + case studies
    ├── Contact.jsx              # Page 3 — form + contact info
    └── NotFound.jsx             # 404 page
```

---

## Responsive Breakpoints

Every component is tested at these screen widths:

| Breakpoint | Target devices |
|---|---|
| 320px | Smallest Android phones (Galaxy A series) |
| 360px | Standard small Android phones |
| 375px | iPhone SE, iPhone 12 mini |
| 390px | iPhone 14, iPhone 15 |
| 480px | Large phones, small landscape |
| 640px | Large phones landscape, small tablets |
| 768px | iPad Mini, tablet portrait |
| 1024px | iPad Pro, small laptops |
| 1280px | Standard laptops |
| 1440px+ | Desktop |

Key mobile features:
- **Sticky call bar** fixed to bottom on mobile (≤768px)
- **WhatsApp button** moves above call bar on mobile
- **Hamburger menu** replaces desktop nav on ≤768px
- **All grids** collapse: 4→2→1, 3→2→1, 2→1 at appropriate breakpoints
- **`font-size: 16px`** on all form inputs (prevents iOS auto-zoom)
- **`min-height: 48px`** on all buttons (WCAG touch target)
- **`viewport-fit=cover`** for iPhone notch support
- **`clamp()`** for fluid typography throughout

---

## Customise Content

**All content in one file:**

```
src/data/siteData.js
```

| Export | What it controls |
|---|---|
| `COMPANY` | Name, phone, email, WhatsApp number, social links |
| `STATS` | 4 numbers in the stats bar |
| `SERVICES` | All 6 service cards + detail sections |
| `WHY_US` | 6 differentiator cards |
| `PACKAGES` | 3 pricing tier cards |
| `PROJECTS` | Portfolio project cards |
| `TESTIMONIALS` | Client quote cards |
| `CASE_STUDY` | Featured case study |

---

## Customise Design

**All design tokens in:**

```
src/styles/global.css
```

```css
--navy:  #0f2a5e;   /* Primary brand colour → change to restyle everything */
--accent: #f5820d;  /* CTA buttons, highlights */
--font-display: 'Syne';   /* Headings */
--font-body:    'Outfit'; /* Body text */
```

To change font: update the `@import` in `public/index.html` and the variables above.

---

## Connect the Contact Form

The form simulates submission by default. To make it live:

**Option A — EmailJS (free, no backend):**
```bash
npm install @emailjs/browser
```
In `Contact.jsx`, replace the `await new Promise(...)` line:
```js
import emailjs from '@emailjs/browser';
await emailjs.send('SERVICE_ID', 'TEMPLATE_ID', form, 'PUBLIC_KEY');
```

**Option B — Any REST API:**
```js
await fetch('/api/enquiry', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form),
});
```

---

## Deploy

**Netlify (free, recommended):**
```bash
npm run build
# Drag the /build folder to netlify.com/drop
```
Or connect GitHub repo for auto-deploy.

**Vercel:**
```bash
npm i -g vercel && vercel
```

**Nginx (VPS):**
```bash
npm run build
# Copy /build contents to your web root
# Add to nginx config:
# location / { try_files $uri /index.html; }
```

---

## Add Real Project Images

1. Add screenshots to `src/assets/`
2. Import in `siteData.js`:
```js
import restaurantImg from '../assets/spice-route.jpg';
```
3. Add `image` field to project objects
4. Use `<img src={project.image} alt={project.name} />` in `FeaturedWork.jsx` and `Work.jsx`

---

## Tech Stack

| | |
|---|---|
| React 18 | UI framework |
| React Router v6 | Client-side routing |
| CSS Modules | Scoped styles — zero class conflicts |
| IntersectionObserver | Scroll animations (native, no library) |
| Google Fonts | Syne (headings) + Outfit (body) |
| Zero UI libraries | Pure custom CSS — full control |

Estimated bundle: ~180KB gzipped. Page load target: <3s on 4G.

---

© 2025 DigiTransform India. All rights reserved.
