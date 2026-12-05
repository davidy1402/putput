# PutPut (顺便记)

A privacy-first, offline-ready Progressive Web App (PWA) for bowel movement timing, stool health tracking, and personalized medical trend analysis.

Built with pure Vanilla JavaScript and zero external dependencies.

---

## Features

- **Stopwatch & Manual Logging**: One-tap real-time timer with live elapsed display, plus manual/backfill record entry: pick any past date, time, and duration for an entry you forgot to log in the moment.
- **Bristol Stool Scale Classification**: Visual Type 1-7 stool shape selector with emojis, titles, and clinical descriptions (from hard lumps to liquid).
- **Multi-Dimensional Context**: Record volume, color (with safety warnings), odor, defecation feeling (strain, incomplete evacuation, urgency), accompanying symptoms (e.g. bleeding), mood, and location.
- **Automated Health Insights Engine**: Instant post-log evaluation providing evidence-based feedback referencing:
  - **Bristol Stool Scale** shape guidelines
  - **Rome IV Criteria** for functional constipation pattern detection (evaluating 30-day ratios of hard stools, straining, and incomplete evacuation > 25%)
  - **Mayo Clinic / Cleveland Clinic** stool color clinical reference guides
  - **Toilet-time guidance**: advice on individual sessions and 7-day average duration when time spent sits above the commonly recommended ~10 minute window (associated with increased hemorrhoid risk)
- **Weekly Analytics & 14-Day Chart**: Real-time stat cards tracking 7-day frequency, average interval, average duration, and an interactive 14-day bar chart.
- **Offline PWA Support**: `Cache-First` Service Worker strategy ensuring full functionality in zero-signal environments (e.g. restrooms).
- **Add to Home Screen (A2HS)**: Web App Manifest with standalone display mode, warm-tone maskable icons, and non-intrusive in-app install prompt.
- **Private by account**: Sign in with Google; each user only ever sees their own records (enforced by Row Level Security in your own Supabase project). Works offline with a per-user on-device cache and syncs when online. One-click JSON backup/restore, CSV export (see [Accounts & Setup](#accounts--setup)).

---

## Tech Stack

- **Core Engine:** Vanilla JavaScript (ES6+, 0 dependencies, pure native DOM)
- **PWA Architecture:** Service Worker (`Cache-First` caching for same-origin assets, network passthrough for cross-origin sync calls, versioned cache cleanup `bm-tracker-v4`), Web App Manifest
- **Styling & Layout:** Native CSS3 with CSS Tokens, Flexbox, CSS Grid, custom warm color palette (`#a97452`, `#f6f4f0`, `#f0e2d6`)
- **Persistence:** Per-user on-device cache (`localStorage`) synced to a user-owned Supabase Postgres table; auth via Supabase + Google OAuth

---

## Quick Start

No build tools, Node modules, or compilation required: runs natively in any modern web browser:

```bash
# Clone the repository
git clone https://github.com/davidy1402/putput.git
cd putput


# Serve locally (required for Service Worker HTTPS/localhost security requirement)
python3 -m http.server 8080 --bind 127.0.0.1
```

Then follow [Accounts & Setup](#accounts--setup) to create `config.js`, and open `http://127.0.0.1:8080/` in your browser.

---

## PWA & Mobile Installation

### Android / Desktop Chrome
1. Visit the hosted HTTPS URL or local server.
2. Click the **安装应用** (Install App) button in the toolbar, or select **Install App** from Chrome menu.

### iOS Safari
1. Open the URL in Safari.
2. Tap the **Share** button (Square with up arrow).
3. Select **Add to Home Screen** (添加到主屏幕).

---

## Data & Privacy

- **Your data, your project:** Records live in your own Supabase project and are readable only by the account that created them. Nothing is sent to anyone else.
- **Export Capabilities:** Export your full history as a standard `.csv` file at any time for personal backup or medical consultation, or a `.json` backup that can be re-imported.
- **No third-party tracking:** No analytics scripts or external fonts; the only network calls go to your Supabase project (and your push relay, if you set one up).

---

## Accounts & Setup

PutPut signs users in with **Google only**. Each user's records are stored in their own account and the database refuses to show one user's rows to anyone else (Row Level Security). You host your own Supabase project, about 10 minutes of setup:

1. **Supabase project:** create a free project at [supabase.com](https://supabase.com).
2. **Database:** in **SQL Editor**, run [`supabase/setup.sql`](supabase/setup.sql). It creates the table and the per-user policies.
3. **Google sign-in:**
   - In Google Cloud Console create an **OAuth client ID** (type *Web application*) and add `https://<project-ref>.supabase.co/auth/v1/callback` as an authorized redirect URI.
   - In Supabase **Authentication → Providers → Google**, enable it and paste the Client ID and Secret.
   - In **Authentication → Providers → Email**, turn the provider **off** so Google is the only way in.
   - In **Authentication → URL Configuration → Redirect URLs**, add the address you open the app at (for example `http://localhost:8080/`).
4. **App config:** edit `config.js` and put in your own `supabaseUrl` and `supabaseAnonKey` (Project Settings → API). The anon key is public by design, so `config.js` is committed so that GitHub Pages can serve it. If you fork this repo, replace the values with your own project.
5. **Run it:** serve the folder over HTTP(S) and open it.

Notes:
- The anon key is meant to be public; protection comes from the policies in `setup.sql`, not from hiding the key.
- Records are cached on the device per user, so a second Google account on the same phone never sees the first one's data. Signing out clears the cache on that device (the cloud copy stays).
- Lock-screen reminders are optional: deploy `push-relay/` to Cloudflare Workers, set `VAPID_PRIVATE_KEY` with `wrangler secret put`, and fill `pushRelayUrl` and `vapidPublicKey` in `config.js`.

## Medical Disclaimer

The automated suggestions and pattern warnings generated by PutPut are based on personal self-reported logs and public medical guidelines (Bristol Stool Scale, Rome IV Criteria, Mayo Clinic / Cleveland Clinic patient education materials). They are intended strictly for personal self-tracking reference and do not replace professional medical diagnosis or treatment.

---

## License

MIT License.
