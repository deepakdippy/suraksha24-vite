# Suraksha24 — Production Vite App

Repo car inventory PWA by CARS24. Converted from single-file CDN app to production Vite + React 18 + Tailwind + Firebase.

## Stack
- **React 18.3** + Vite 5.3 (production build)
- **Firebase 10** (Auth — Google sign-in)
- **Tailwind CSS 3.4** (production purged)
- **vite-plugin-pwa** (Workbox service worker)
- **Vercel** (zero-config deployment)

## Quick Start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview production build locally
```

## Deploy to Vercel

### Option A — Vercel CLI
```bash
npm install -g vercel
vercel --prod
```

### Option B — GitHub
1. Push this folder to a GitHub repo
2. Go to https://vercel.com → New Project
3. Import the repo → Framework: Vite → Deploy

No environment variables needed (Firebase config is baked in).

## Project Structure

```
suraksha24/
├── index.html                  # Entry HTML with loader
├── vite.config.js              # Vite + PWA config
├── tailwind.config.js
├── postcss.config.js
├── vercel.json                 # SPA routing + cache headers
├── public/
│   ├── manifest.json           # PWA manifest
│   └── icon-{72..512}.png      # App icons
└── src/
    ├── main.jsx                # React root
    ├── App.jsx                 # Main orchestrator
    ├── index.css               # Tailwind + global styles
    ├── firebase.js             # Firebase init
    ├── assets/
    │   └── logo.js             # Base64 logo (no network req)
    ├── constants/
    │   ├── index.js            # CONFIG, AGENTS, colors, sample data
    │   └── translations.js     # 6-language i18n + t() helper
    ├── utils/
    │   └── index.js            # formatCurrency, getStatus, tl helpers
    └── components/             # 20 components (one file each)
        ├── AuthScreen.jsx
        ├── ProfileForm.jsx
        ├── Header.jsx
        ├── HeroBanner.jsx
        ├── StatusTabs.jsx
        ├── FilterChips.jsx
        ├── BottomNav.jsx
        ├── CarCard.jsx
        ├── BundleCard.jsx
        ├── CarDetailModal.jsx
        ├── BidModal.jsx
        ├── ContactModal.jsx
        ├── FeedbackModal.jsx
        ├── ContactPage.jsx
        ├── SavedCars.jsx
        ├── GetAppsPage.jsx
        ├── Logo.jsx
        ├── HeartIcon.jsx
        ├── LangSwitcher.jsx
        └── Toast.jsx
```

## Bundle Size (gzip)
| Chunk          | Gzip   |
|----------------|--------|
| react-vendor   | 43 KB  |
| firebase-auth  | 31 KB  |
| app + all UI   | 61 KB  |
| lucide icons   |  4 KB  |
| CSS            |  2 KB  |
| **Total**      | **141 KB** |

Previous: ~750 KB CDN waterfall. **Reduction: ~80%**

## PWA
- Workbox GenerateSW precaches all assets
- Cache-first for fonts (Google Fonts)
- Runs offline after first visit
- Installable on Android (Chrome) and iOS (Safari)

## Firebase
- Project: `suraksha24-v1`
- Auth: Google sign-in only
- No Firestore/Storage used — all data via Google Apps Script

## Notes
- All state managed in `App.jsx` (no Redux needed)
- `sessionStorage` caches car data for 5 min (reduces Apps Script calls)
- `localStorage` persists: language, saved cars, profile completion flag
- `no-cors` fetch mode used for Apps Script POSTs (by design)
