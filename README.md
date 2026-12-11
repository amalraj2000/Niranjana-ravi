# Niranjana Ravi — Cybersecurity Portfolio

React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
npm run preview
```

## Edit content
All text lives in `src/data/content.ts` — profile, education, skills (with `Learning`/`Beginner`/`Practicing` levels), projects (status + GitHub links), learning journey, certifications, and contact links. Replace `[Bracketed]` placeholders with real details.

**Contact form:** create a free form at formspree.io and paste its endpoint into `contact.formEndpoint`. Until then the form validates but honestly reports that it cannot deliver.

## Deploy
Push to GitHub, then import the repo in Vercel or Netlify (build: `npm run build`, output: `dist`).
