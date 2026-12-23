# Adamu Ahmad (Dattijo) — Web Developer Portfolio

A minimalist, accessible, and fast-loading personal developer portfolio built with **React (Vite)** and **Tailwind CSS**. Designed to showcase production-focused full-stack web applications with clean visual hierarchy, strict W3C semantic standards, and full Light/Dark mode support.

> **Live Demo:** `(https://portofolio-omega-six-67.vercel.app/)`

---

## Key Features

- **Minimalist Design System:** Navy Blue, Black, and White palette engineered for high readability and strict **WCAG 2.1 AA** color contrast in both themes.
- **Persistent Light & Dark Mode:** Respects OS system preference (`prefers-color-scheme`), persists selection in `localStorage`, and prevents Flash of Unstyled Content (FOUC) on load.
- **Data-Driven Architecture:** All portfolio content—projects, tech stack, bio, and contact links—is decoupled into `src/data/portfolioData.js` for effortless updates without modifying UI components.
- **Semantic & Accessible HTML5:** Built strictly to W3C standards with proper landmark elements, heading hierarchy, keyboard focus states, and ARIA attributes.
- **Interactive Contact Section:** Includes one-click email copy functionality and a **Web3Forms**-ready contact form powered by custom React inline validation.
- **Direct CV Download:** Integrated PDF resume download accessible from the navigation bar, hero section, and contact panel.

---

## Featured Projects

| Project | Description | Core Tech Stack | Repository |
| --- | --- | --- | --- |
| **EduTracker** | Multi-role school management system with bulk Excel imports, PDF broadsheets, and hash-based public result verification. | Laravel 10, React 18, Tailwind CSS, Radix UI, Recharts, MySQL | [GitHub](https://github.com/Dattijo12/edutrack) |
| **SmartRent** | Agency-scoped property & tenancy management platform with magic-link Landlord Portals and QR-verifiable rent receipts. | Laravel 12, React 18, Tailwind CSS, Sanctum, MySQL | [GitHub](https://github.com/Dattijo12/smart-rentt) |
| **SaaS POS & Inventory** | Multi-tenant retail POS with offline checkout (IndexedDB/Dexie.js), Paystack billing webhooks, batch expiry alerts, and credit tracking. | Laravel 10, React 18, TypeScript, Tailwind CSS, Zustand, MySQL | [GitHub](https://github.com/Dattijo12/pos-inventory) |
| **Islam Hub** | Educational Islamic learning portal featuring structured lessons, interactive quizzes, downloadable resources, and live Hijri date conversion. | PHP, Bootstrap 5, HTML5, CSS3 | [GitHub](https://github.com/Dattijo12/islam_hub) |

---

## Tech Stack

- **Framework:** React (Vite)
- **Styling:** Tailwind CSS (Class-based Dark Mode)
- **Icons:** Lucide React
- **Typography:** Inter & JetBrains Mono
- **Deployment:** Vercel

---

## Project Structure

```text
├── public/
│   ├── cv/
│   │   └── Adamu-Ahmad-CV.pdf        # Downloadable resume
│   └── images/                       # Project screenshots (16:9 PNGs)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   ├── TechStack.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js          # Single source of truth for all content
│   ├── hooks/
│   │   └── useTheme.js               # Theme state & localStorage persistence
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── package.json
