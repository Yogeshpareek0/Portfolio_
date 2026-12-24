# Yogesh Pareek — Developer Portfolio

A responsive portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion** and **Lucide icons**. All content comes from the resume and lives in one file, so it's easy to update.

## Features

- Dark / light theme: dark by default, the visitor's choice is saved in `localStorage`, no flash on load
- Responsive layout with a mobile navigation drawer
- Sections: Hero, About, Skills, Experience, Projects, Education (with key strengths), Contact
- Scroll progress bar, active-section nav indicator, scroll-reveal animations, back-to-top button
- Contact form with client and server validation, success/error states, honeypot spam check, and a `mailto:` fallback
- SEO metadata, Open Graph image, JSON-LD, favicon, custom 404 page
- Accessibility: skip link, ARIA labels, keyboard focus styles, `prefers-reduced-motion` support

## Getting started

Requires Node.js 18.18 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm run build      # production build
npm start          # serve the production build
npm run lint       # TypeScript type check (tsc --noEmit)
```

## Updating your content

Edit **`data/portfolio.ts`**. It holds your name, contact details, skills, experience, projects and education.

- To show **GitHub**, **LinkedIn** or **location**, fill in `site.github`, `site.linkedin` and `site.location`. They were not in the resume, so they are empty and hidden for now.
- To add a **project link**, set `liveUrl` or `githubUrl` on that project.
- To use a **profile photo**, put it in `public/` and replace the "YP" monogram in `sections/Hero.tsx` with a `next/image` component.
- To update the **resume PDF**, replace `public/Yogesh_Pareek_Resume.pdf` (keep the file name, or change `site.resumePath`).

## Contact form setup (Resend)

The form posts to `/api/contact`, which sends email through [Resend](https://resend.com). No extra package is needed.

1. Create a Resend account and an API key.
2. Copy `.env.example` to `.env.local` and fill in:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Your Resend API key (server-side only, never exposed to the browser) |
| `CONTACT_TO_EMAIL` | Inbox that receives messages |
| `CONTACT_FROM_EMAIL` | Sender address. `Portfolio <onboarding@resend.dev>` works for testing; use an address on your verified domain for production |
| `NEXT_PUBLIC_SITE_URL` | Your public site URL, used for SEO and Open Graph |

If `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is missing, the form shows a message with an **Open in my email app** link that pre-fills a `mailto:` message, so visitors can still reach you.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository. The Next.js preset is detected automatically.
3. Under **Environment Variables**, add the four variables above.
4. Click **Deploy**.

Or with the CLI: `npm i -g vercel && vercel --prod`.

After the first deploy, set `NEXT_PUBLIC_SITE_URL` to your real domain and redeploy so canonical and Open Graph URLs are correct.

## Project structure

```
app/            Routes, layout, global styles, API route, 404, icon, OG image
components/     Navbar, Footer, ThemeToggle, Reveal, ScrollProgress, BackToTop, ...
sections/       Hero, About, Skills, Experience, Projects, Education, Contact
hooks/          useTheme, useActiveSection
lib/            Shared form validation
data/           portfolio.ts — all site content
public/         Resume PDF and static assets
```
