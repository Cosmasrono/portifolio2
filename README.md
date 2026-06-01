# Cosmas Rono — Portfolio

A modern, dark-themed portfolio for a Business Central Consultant & Full-Stack Developer.
Built with **Next.js 14 (App Router)**, **Tailwind CSS**, **Framer Motion** and **Lucide icons**.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Vercel auto-detects Next.js. Click **Deploy**.
4. Add your `nebtech.online` domain under Settings → Domains.

## Customise your content

Everything lives in **one file**: `src/data/content.js`
Edit your name, roles, projects, experience, skills, blog posts and links there.

### Add your photo
- Drop your image at `public/profile.jpg`
- In `src/data/content.js`, change `photo:` to `"/profile.jpg"`

### Add your CV
- Drop your PDF at `public/cv.pdf`
- The "Download CV" button already points to `/cv.pdf`

### Update social links
In `src/data/content.js` → `socials`, set your real GitHub and LinkedIn URLs.

## Project images
Project images currently use free Unsplash photos (open-source, license-free).
Swap any `image:` URL in `content.js` with your own screenshots for a stronger portfolio.

## Notes
- Colors are defined in `tailwind.config.js` (neon green + cyan accents).
- Fonts: JetBrains Mono (display) + Sora (body), loaded via `next/font`.
