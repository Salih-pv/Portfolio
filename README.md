# Muhammed Salih P V — Portfolio

A minimal Swiss Bento-grid developer portfolio built with **React**, **Vite**, and **Tailwind CSS**.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Updating Your Portfolio

All content is centralized in **`src/data/portfolio.js`**:
- **Add or edit projects:** Update the `PROJECTS` array (including `githubUrl` and `liveUrl`).
- **Update skills / stats / achievements:** Edit `EXPERTISE`, `STATS`, or `ACHIEVEMENTS`.
- **Replace your photo or resume:** Overwrite `public/profile.jpg` or `public/resume.pdf`.

## Deploying to Vercel

1. Push this folder to a new GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import your repository.
3. Vercel automatically detects **Vite** (`npm run build`, output directory `dist`). Click **Deploy**.
