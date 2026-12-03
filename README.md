# Skillcraft

Skillcraft is a responsive e-learning site built with **Next.js 15** (App Router), **TypeScript**, and **React**.

Orange–yellow Skillcraft branding, live/recorded course listings, blog, and client-side demo auth (localStorage).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

Production build:

```bash
npm run build
npm start
```

## Demo login

- Email: `skillcraft@gmail.com` (username `skillcraft` also works)
- Password: `12345654321`

Routes: `/login`, `/register`, `/account`

## Deploy on Vercel

1. Import the repository in Vercel
2. **Framework Preset:** **Next.js**
3. Root Directory: `./` (project root with `package.json`)
4. Build Command: `next build` (default)
5. Output Directory: leave default (`.next`)
6. Deploy

`vercel.json` sets `"framework": "nextjs"` for the Next.js preset.

## Project structure

```
src/
  app/           # App Router pages + globals.css
  components/    # Header, Footer, auth UI, etc.
  data/site.ts   # Site content and course data
  lib/auth.ts    # Client localStorage auth
public/
  assets/        # Logo, hero images, course covers
```