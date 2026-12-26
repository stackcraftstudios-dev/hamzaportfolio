# Hamza Bin Zia — Portfolio

An interactive 3D portfolio website for **Hamza Bin Zia** (Rawalpindi, Pakistan), built
from his CV: sales executive, new-hire trainer, map designer and office-administration
professional.

## Tech stack

| Layer      | Choice                                                        |
| ---------- | ------------------------------------------------------------- |
| Framework  | Vite + React 19 + TypeScript                                  |
| Styling    | Tailwind CSS v4 (CSS-first config)                            |
| 3D         | Three.js — slow brass point-cloud globe, soft crystal blob, quiet particles |
| Animation  | GSAP + ScrollTrigger, Lenis smooth scroll                     |
| Typography | Fraunces (serif display) + Inter (body)                       |
| Backend    | Supabase (Postgres + RLS + publishable key)                   |
| Hosting    | Vercel                                                        |

## Features

- **3D hero scene** — quiet interactive point-cloud globe (muted brass + ivory), soft
  displaced crystal blob, sparse drifting particles, pointer parallax and scroll fade.
  Respects `prefers-reduced-motion` and pauses when off-screen.
- **Editorial design** — strict black & white (pitch black + crisp white with gray
  secondary text), Fraunces serif display with italic accents, masthead strip,
  oversized index numerals, hairline rules, flat surfaces, a ledger-style stats strip
  and asymmetric grids.
- **Motion** — GSAP word-mask reveals, staggered fades, scroll-triggered skill bars,
  typing-speed ring, animated counters and a quiet typewriter role rotator.
- **Live content from Supabase** — hero settings, stats, education, courses, services,
  experiences and skills are stored in Postgres and fetched at runtime. If Supabase is
  unreachable the site falls back to a bundled copy of the CV content.
- **Working contact form** — validated in the browser, then inserted into the
  `hamza_contact_messages` table through the Supabase REST API. RLS allows anonymous
  inserts only; messages are never readable by visitors.
- **SEO** — meta/OG tags, JSON-LD `Person` schema, semantic sections, CV download.

## Supabase schema

Tables (created via migrations, `hamza_` prefixed to avoid collisions in a shared project):

- `hamza_settings(key, value jsonb)` — hero, about, stats, education, courses, services
- `hamza_experiences(role, company, location, period, duration, summary, highlights, sort_order)`
- `hamza_skills(name, category, level, sort_order)`
- `hamza_contact_messages(name, email, subject, message, created_at)`

Row Level Security:

- `anon` can **SELECT** settings, experiences and skills.
- `anon` can **INSERT** contact messages (no read/update/delete).

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — defaults are baked in
npm run dev                  # http://localhost:5173
```

Build for production:

```bash
npm run build                # type-check + bundle to dist/
npm run preview
```

## Environment variables

| Variable                          | Purpose                                |
| --------------------------------- | -------------------------------------- |
| `VITE_SUPABASE_URL`               | Supabase project URL                   |
| `VITE_SUPABASE_PUBLISHABLE_KEY`   | Supabase publishable (anon) key        |

Both have safe defaults for this project, so the site works out of the box.

## Deployment

The Vercel project (`hamzaportfolio`, team *StackCraft Studios*) builds with
`npm run build` and outputs `dist/`. Environment variables are configured on Vercel for
production, preview and development.
