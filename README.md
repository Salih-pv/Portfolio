# Muhammed Salih P V — Portfolio

Minimal Swiss Bento-grid developer portfolio built with **React**, **Vite**, and **Tailwind CSS**, showcasing my full-stack and AI projects, achievements, and resume.

**Live Site:** [salih-pv.vercel.app](https://salih-pv.vercel.app)

![Portfolio Preview](./public/og-image.png)

## Highlights

- **Swiss Bento Layout:** Responsive 3-column dashboard designed for clean visual hierarchy and zero clutter.
- **Data-Driven Architecture:** All projects, expertise tags, metrics, and achievements are decoupled into a single `src/data/portfolio.js` module.
- **Interactive Modals:** Case-study breakdowns, hackathon/DSA milestones, and an in-browser resume view with direct PDF download.
- **Production Optimized:** Compiled Tailwind CSS, custom vector favicon, and OpenGraph social preview metadata.

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS
- **Icons:** Lucide React
- **Deployment:** Vercel (CI/CD via GitHub)

## Project Structure

```text
├── public/                 # Static assets (profile photo, resume PDF, favicon, OG card)
└── src/
    ├── components/         # Modular UI components (BentoGrid, ProjectsSection, Modals, etc.)
    ├── data/portfolio.js   # Centralized content and project metadata
    ├── App.jsx             # Root layout and modal state
    └── index.css           # Tailwind directives and custom utility styles
