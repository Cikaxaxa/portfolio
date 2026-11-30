# Asyraf Arif — Portfolio Website

Personal portfolio built with **Next.js 16 · React 19 · Tailwind CSS v4 · TypeScript**.
Deploys free on **Vercel** with automatic HTTPS and auto-deploys on every push.

## Run it locally

```bash
npm install     # first time only
npm run dev     # → http://localhost:3000
```

## Updating your content (no coding knowledge needed)

Almost everything lives in **one file**: [`src/data.ts`](src/data.ts)

| What you want to change     | Where in `data.ts` |
| --------------------------- | ------------------ |
| Name, email, phone, location | `personal`         |
| Highlight numbers in hero    | `stats`            |
| About me paragraphs         | `about`            |
| Work experience             | `experience`        |
| Projects                    | `projects`          |
| Skills groups               | `skillGroups`       |
| Education                   | `education`         |

Extra notes:

- **Your CV (resume PDF)**: replace `public/Asyraf-Arif-Resume-2026.pdf` with your
  latest resume. If you rename it, also update `personal.resume` in `data.ts`.
- **GitHub / LinkedIn buttons**: set `github` and `linkedin` in `data.ts` once you
  have your profile URLs.
- **Colors**: accent colors are `indigo` / `cyan` Tailwind classes inside
  `src/components/*`; page background tokens are in `src/app/globals.css`.
- **SEO title & description**: `src/app/layout.tsx` (`metadata` export).

After editing, preview with `npm run dev` — or just commit and push; the live
site rebuilds itself automatically.

## Deploying to the web (free, ±5 minutes)

1. **Push this project to GitHub** (create an empty repo first at
   https://github.com/new — name it `portfolio`, no README):

   ```bash
   git add -A
   git commit -m "Update portfolio"
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```

2. **Import into Vercel**:
   - Go to https://vercel.com/new and sign in with GitHub.
   - Pick the `portfolio` repo → click **Deploy**.
   - Live at `https://<your-username>.vercel.app` within a minute.

3. **Custom domain (optional)** — Vercel → your project → *Settings → Domains* →
   add your domain and follow the DNS instructions.

## Project structure

```text
├── public/                          # static files
│   └── Asyraf-Arif-Resume-2026.pdf  # downloadable CV
├── src/
│   ├── app/
│   │   ├── layout.tsx               # site shell, SEO metadata, dark-mode bootstrap
│   │   ├── page.tsx                 # assembles all sections
│   │   └── globals.css              # theme tokens & global styles
│   ├── components/                  # one file per section
│   │   ├── Navbar.tsx               # sticky nav, dark/light toggle, mobile menu
│   │   ├── Hero.tsx                 # intro, badges, stats, CTA buttons
│   │   ├── About.tsx  Experience.tsx  Projects.tsx
│   │   ├── Skills.tsx  Education.tsx  Contact.tsx
│   │   ├── Footer.tsx  Reveal.tsx  SectionHeading.tsx  Icons.tsx
│   └── data.ts                      # ← ALL portfolio content lives here
└── package.json
```
