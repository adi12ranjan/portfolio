# Aditya Ranjan — Portfolio

Personal portfolio website for Aditya Ranjan, a first-year B.Tech CSE student at NERIST (North Eastern Regional Institute of Science and Technology) building web and mobile projects.

It features a light-cream C++ opening animation, Hero, About (plain text alongside a Python class), grouped Skills (`Languages`, `Web`, `Mobile`, `Data and cloud`, `Tools`), a **Creations** section covering:

- **[Smriti](https://github.com/adi12ranjan/Smriti)** — voice-first web app for cognitive care built with Team VISION (`TypeScript`, `React`, `Next.js`, `Tailwind CSS`, `Firebase`, `Web Speech API`, `Vercel`)
- **Mera Udhaar** — offline-first Android app for shopkeepers (`TypeScript`, `React Native`, `Expo`, `SQLite`, `Google Drive API`, `EAS Build`)
- **[Coach](https://coach-pwa-qa.4adityaranjan.workers.dev/)** — progressive web app for coaching institutes

It also includes a Journey timeline, a Formspree-connected Contact form, and an interactive mini terminal (press `` ` `` or click **Terminal**).

All editable content lives in `src/data.js`.

## Tech

- Vite
- HTML, CSS, and vanilla JavaScript
- GSAP + ScrollTrigger
- Lucide icons & Simple Icons
- Formspree (contact form)
- Deployable on Cloudflare Workers static assets (`wrangler.jsonc`) and Vercel (`vercel.json`)

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Credits

- Hero background photo: [Paul Jarvis](https://unsplash.com/photos/6J--NXulQCs) (Unsplash)
