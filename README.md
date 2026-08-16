# Masai Mara Hyderabad — Website + Admin Console

A modern, animated website for **Masai Mara Hyderabad**, a safari-themed staycation in Mokila,
plus a password-protected admin console for managing bookings and gallery media.

- **Frontend:** React + Vite + Tailwind CSS (deploy on **Netlify**)
- **Backend:** **Supabase** (Postgres database, Auth, Storage)

---

## 1. What's included

```
masaimara/
├── public/
│   ├── images/        ← logo + gallery photos (already included)
│   └── videos/        ← hero background + gallery videos (already included, no audio)
├── src/
│   ├── components/     Navbar, Hero, About, Suites, Packages, Gallery, Contact, Footer...
│   ├── pages/           Home.jsx, NotFound.jsx
│   ├── admin/            Login, Dashboard, Bookings, GalleryManager
│   ├── context/          AuthContext.jsx (Supabase auth)
│   └── lib/               supabaseClient.js
├── supabase/
│   └── schema.sql       ← run this once in your Supabase project
├── netlify.toml
├── .env.example
└── package.json
```

Public website sections: Home (autoplay video hero) → About (from the Telangana Today
feature) → Suites (video walkthrough) → Packages (pricing) → Gallery (photos + videos,
lightbox) → Contact (booking form + map + WhatsApp).

Admin console at **`/admin`**: booking requests inbox (filter, update status, WhatsApp reply,
delete) and a gallery manager (upload/delete photos & videos, shown live on the site).

---

## 2. Set up Supabase (backend)

1. Go to [supabase.com](https://supabase.com) → create a new project (choose any region close
   to India, e.g. Mumbai/Singapore). Save the database password somewhere safe.
2. Once the project is ready, open **SQL Editor** → **New Query**.
3. Open `supabase/schema.sql` from this folder, copy **the entire file**, paste it into the SQL
   editor, and click **Run**. This creates:
   - `bookings` table (booking requests)
   - `gallery_items` table (photos/videos)
   - `packages` table (pricing, optional to edit later)
   - Row Level Security policies (public can submit bookings & view gallery; only logged-in
     admins can manage data)
   - A public storage bucket named `gallery` for photo/video uploads
4. Create your admin login: go to **Authentication → Users → Add User**. Enter an email and a
   password you'll use to log in at `/admin/login`. (Turn OFF "Auto confirm user" only if you
   want an email confirmation step — for a single admin account, leaving auto-confirm ON is
   simplest.)
5. Go to **Project Settings → API**. Copy:
   - **Project URL** → this is `VITE_SUPABASE_URL`
   - **anon public** key → this is `VITE_SUPABASE_ANON_KEY`

   ⚠️ Only ever use the **anon public** key in the frontend — never the `service_role` key.

---

## 3. Run locally (optional, to preview before deploying)

Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
cd masaimara
cp .env.example .env
# open .env and paste in your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY

npm install
npm run dev
```

Visit `http://localhost:5173`. Admin console: `http://localhost:5173/admin/login`.

---

## 4. Deploy the frontend to Netlify

**Option A — Netlify UI (recommended, no CLI needed):**

1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. In Netlify: **Add new site → Import an existing project** → pick your repo.
3. Build settings (Netlify should auto-detect these from `netlify.toml`, but confirm):
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Before deploying, add environment variables: **Site settings → Environment variables**
   - `VITE_SUPABASE_URL` = your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` = your Supabase anon public key
5. Click **Deploy site**.

**Option B — Netlify CLI:**

```bash
npm install -g netlify-cli
cd masaimara
netlify login
netlify init
netlify env:set VITE_SUPABASE_URL "https://your-project.supabase.co"
netlify env:set VITE_SUPABASE_ANON_KEY "your-anon-key"
netlify deploy --prod
```

The `netlify.toml` already configures the SPA redirect rule (so refreshing `/admin` or any
route doesn't 404) and long-term caching for images/videos.

---

## 5. Using the Admin Console

- Go to `yoursite.com/admin/login` and sign in with the email/password you created in Supabase
  Authentication.
- **Overview** — quick stats (total/pending/confirmed bookings, gallery item count).
- **Bookings** — every reservation request submitted from the Contact form appears here
  automatically. Filter by status, search, update status (pending/confirmed/cancelled), reply
  instantly on WhatsApp, or delete a request.
- **Gallery & Videos** — upload new photos or videos (they're stored in Supabase Storage and
  instantly appear in the live site's Gallery section); delete anything you no longer want
  shown. If the gallery table is empty, the site automatically falls back to the built-in
  default photos/videos in `public/images` and `public/videos` — so the site never looks empty.

To add a second admin user later, just add another user in Supabase → Authentication → Users.

---

## 6. Customizing content

- **Packages/pricing:** edit rows in the Supabase `packages` table directly (Table Editor), or
  edit the fallback array in `src/components/Packages.jsx`.
- **WhatsApp number / phone:** search for `918179383742` across `src/` and replace.
- **Google Maps:** the embedded map and "Get Directions" link use the coordinates from the
  property's Google Maps listing — update `MAPS_URL` in `src/components/Contact.jsx` if the pin
  ever changes.
- **Colors/fonts:** brand colors and the `Fraunces`/`Poppins` fonts are defined in
  `tailwind.config.js` and `index.html`.

---

## 7. Notes on the media files

- All three videos (`hero-bg.mp4`, `gallery-aerial.mp4`, `gallery-night.mp4`) have been
  re-encoded from your original Instagram clips: **audio removed**, and every on-screen caption
  ("Wait is this Hyderabad?", "You won't believe...", etc.) trimmed out — only clean, caption-free
  footage was kept. They're compressed for fast web playback while staying sharp.
- `hero-bg.mp4` autoplays muted and loops behind the homepage — this is required by all
  browsers for autoplay to work (a video with sound cannot autoplay).
- Gallery photos were extracted as high-resolution stills from the same clean footage.

---

## 8. Troubleshooting

- **Booking form / gallery shows nothing or errors in console:** double-check
  `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set correctly in Netlify's environment
  variables (and locally in `.env`), then redeploy/restart.
- **Can't log into `/admin`:** confirm the user exists in Supabase → Authentication → Users and
  that "Email confirmed" is true (or that auto-confirm was on when created).
- **Uploads fail in Gallery Manager:** confirm `supabase/schema.sql` ran successfully — it
  creates the public `gallery` storage bucket and its access policies.
- **404 on refresh for `/admin` or any route:** confirm `netlify.toml` was deployed — it
  contains the SPA redirect rule required for React Router.
