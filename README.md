# Aditya — Cybersecurity Portfolio (v1 Core)

A real, deployable portfolio + admin CMS: Next.js frontend, Node/Express API,
MongoDB, JWT auth, Cloudinary media storage. This is the **core build** agreed
on as v1 — see "Phase 2" at the bottom for what's intentionally deferred.

## Structure

```
backend/     Express + MongoDB API (auth, content CRUD, uploads)
frontend/    Next.js 14 (App Router) + TypeScript + Tailwind
```

## Quick start

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# edit .env: MONGO_URI, JWT_SECRET, CLOUDINARY_*, ADMIN_EMAIL/ADMIN_PASSWORD

npm run seed:admin   # one-time — creates your single admin user
npm run dev          # starts on http://localhost:5000
```

You need a MongoDB connection string (a free MongoDB Atlas cluster works
fine) and a free Cloudinary account (cloud name, API key, API secret) for
image/PDF uploads.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local
# NEXT_PUBLIC_API_URL should point at your backend (http://localhost:5000 for local dev)

npm run dev   # starts on http://localhost:3000
```

Visit `/admin/login` and sign in with the ADMIN_EMAIL / ADMIN_PASSWORD you
seeded. Every section on the public site (hero stats, about, education,
experience, projects, certifications, skills, blog, achievements, social
links, resume, contact inbox, SEO/theme settings) is editable from
`/admin/dashboard` — no source code edits needed for content updates.

## How content editing works

- **Projects** and **Blog posts** have dedicated admin screens (slugs,
  draft/publish, cover images, tags) at `/admin/dashboard/projects` and
  `/admin/dashboard/blog`.
- **Education, Experience, Certifications, Skills, Achievements, Social
  Links** all share one reusable table+form component
  (`components/admin/GenericCrudManager.tsx`), configured per-resource in
  `app/admin/dashboard/resourceConfig.ts`. Same pattern on the backend: one
  generic CRUD factory (`backend/utils/genericCrud.js`) is reused across all
  six models instead of six near-identical controllers.
- **Resume** supports multiple uploaded versions with one marked "active"
  (the one visitors download).
- **Site Settings** is a singleton document covering hero copy/stats, about
  content, contact info, and basic SEO fields.

## Deployment

- **Frontend → Vercel**: import the `frontend/` folder as the project root,
  set `NEXT_PUBLIC_API_URL` to your deployed backend URL.
- **Backend → Render**: new Web Service pointed at `backend/`, build command
  `npm install`, start command `npm start`, add all `.env` vars in Render's
  dashboard (never commit `.env`).
- **Database**: MongoDB Atlas (free tier is enough to start).
- **Media**: Cloudinary (free tier is enough to start).

## Security baseline already in place

- Passwords hashed with bcrypt (12 rounds), never returned by the API
- JWT auth on every write route; public routes are read-only and only ever
  return published/active content
- Rate limiting: 300 req/15min blanket on `/api`, 10 login attempts/15min,
  5 contact submissions/15min per IP
- `helmet` security headers, CORS locked to `CLIENT_URL`
- Input validation/escaping on the public contact form
- File uploads restricted by mime type and capped at 25MB

## Phase 2 (deliberately deferred — see prior discussion)

Not built yet, by design, so v1 could ship as a real working product instead
of stalling on scope:

- Two-factor authentication, audit logs, login history
- Analytics dashboard (visitors, views, country/device breakdowns)
- AI features (chatbot, SEO suggestions, tag suggestions, summaries)
- Testimonials with approval flow, FAQs
- Newsletter, PWA support, command palette, cookie consent banner
- Virus scanning on uploads (currently: mime-type + size limits only)

Each of these can be added incrementally on top of this codebase without a
rewrite — the models, routes, and admin UI pattern are already set up to
extend.

## Known follow-ups worth doing before going fully live

- The `screenshots` array on Project (multi-image gallery) isn't wired into
  the generic admin form yet — cover image, logo, and one documentation file
  are. Add a small multi-upload widget when you're ready for full galleries.
- `react-icons/si` icon names for TryHackMe/HackToTheBox — verify they exist
  in the installed `react-icons` version after `npm install`; swap for a
  custom SVG if not.
- No automated tests yet — add at least a smoke test for auth + one CRUD
  round-trip before relying on this for a real deployment.
