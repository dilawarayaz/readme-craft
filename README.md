# ReadMeCraft — GitHub Profile README Generator

Build a beautiful GitHub profile README in minutes — pick your skills, socials and
stats cards, preview it live, then copy or download the markdown.

**Live demo:** https://readme-craft-dilawars-projects-825d5766.vercel.app/

## What it does

- **About-you form** — name, headline, bio, location, current work, what you're
  learning, collaboration interests, "ask me about", fun fact.
- **Skills picker** — 38 curated skills across Languages, Frameworks, Databases &
  Cloud and Tools, each rendered as a real shields.io badge with its brand colour
  and logo — plus custom skills of your own.
- **Socials** — GitHub, LinkedIn, X/Twitter, YouTube, website and email, rendered
  as clickable badge links (usernames only — URLs are built for you).
- **Stats cards** — GitHub stats, top languages, contribution streak and trophies,
  with 10 themes (dark, radical, tokyonight, dracula, gruvbox…). Cards are hidden
  automatically until you add your GitHub username.
- **Typing-animation header** — animated intro lines (readme-typing-svg) and a
  live profile-views badge.
- **Live preview** — see exactly how the README will look on GitHub, side by side
  with the raw markdown.
- **Copy & download** — one click copies the markdown, or download it as
  `README.md`.
- **3 presets** — Minimal, Developer Pro and Creative, plus a sample profile to
  start from. Your inputs are saved in the browser (localStorage) — nothing is
  uploaded anywhere.

## How to use it on GitHub

1. Click **Copy README** (or download the .md file).
2. Create a public repository named exactly like your GitHub username
   (`username/username`).
3. Add a file called `README.md` and paste the markdown in.
4. Commit — your new profile README appears on your GitHub profile page.

## Tech stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS**
- Fully client-side — no API keys, no backend, no database. Badges and stats
  cards come from free public services (shields.io, github-readme-stats,
  readme-typing-svg, komarev).

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## License

MIT
