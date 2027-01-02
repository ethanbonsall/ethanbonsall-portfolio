# Ethan Bonsall — Portfolio

Personal portfolio website live at **[ethanbonsall.com](https://www.ethanbonsall.com)**, built with Next.js, TypeScript, and Tailwind CSS.

## What's Inside

- **Portfolio (`/`)** — Interactive hero, work experience timeline (UNC AMPLab, Marsh McLennan Agency, Sheetz, freelance work), filterable project showcase (`All` / `Web` / `AI` / `Data`), education & leadership, coursework, and tech stack.
- **Resume (`/Ethan-Bonsall-Resume.pdf`)** — Directly downloadable PDF served from `web/public/`.
- **Birthday App (`/birthday`, `/birthday/spotify`)** — Event site with RSVP submissions, photo uploads, and shared Spotify playlist integration backed by Supabase and Next.js API routes.
- **Custom Pages (`/people/*`)** — Personalized pages under `web/pages/people/`.

## Tech Stack

- **Framework & Language:** Next.js 16 (Pages Router), React 19, TypeScript
- **Styling & Motion:** Tailwind CSS, Framer Motion, Lucide React
- **Data & Integrations:** Supabase, TanStack React Query, Spotify API
- **Deployment & Analytics:** Vercel, Vercel Analytics

## Project Structure

```text
portfolio/
└── web/
    ├── components/
    │   ├── Portfolio/     # Navbar, hero, experience, projects, education, coursework, skills
    │   └── ...            # Shared UI components (logo, RSVP modal, theme toggle)
    ├── pages/
    │   ├── index.tsx      # Main portfolio page
    │   ├── birthday/      # Event RSVP & Spotify playlist pages
    │   ├── people/        # Custom friend pages
    │   └── api/           # API routes for birthday RSVP, photos, and Spotify
    ├── public/
    │   ├── assets/        # Project screenshots, tech logos, and profile images
    │   └── Ethan-Bonsall-Resume.pdf
    └── styles/
        └── globals.css    # Tailwind directives, theme variables, and surface styles
```

## Links

- **Website:** [ethanbonsall.com](https://www.ethanbonsall.com)
- **Homebase:** [tools.ethanbonsall.com](https://tools.ethanbonsall.com)
- **Daily Game:** [tools.ethanbonsall.com/calibrate](https://tools.ethanbonsall.com/calibrate)
- **LinkedIn:** [linkedin.com/in/ethanbonsall](https://www.linkedin.com/in/ethanbonsall/)
- **GitHub:** [github.com/ethanbonsall](https://github.com/ethanbonsall)
