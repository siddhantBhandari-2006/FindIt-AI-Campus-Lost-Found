# FindIt — AI-Powered Campus Lost & Found System

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?logo=tailwindcss&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

A modern, responsive web application that helps college students **report lost and found items** and **automatically match similar reports** using an explainable client-side matching engine.

> **Live Demo:** _Add your Vercel URL here after deploying (e.g., `https://findit-campus.vercel.app`)_

---

## Features

- **Explore Campus Dashboard:** Live summary stats (*Open Lost*, *Open Found*, *Smart Matches*, *Items Returned*) with instant search, status tabs, category/location filters, and sorting.
- **Report Lost & Found Items:** Guided modal form with inline validation, campus building selector, optional color/brand fields, and **optional photo upload** (automatically resized and compressed for fast browser storage).
- **Explainable Smart Matching Engine:** Automatically pairs open lost and found items, assigns a **0–100% confidence score**, highlights matched keywords, lists plain-English reasons, and shows a collapsible per-signal score breakdown.
- **Smart Matches Hub:** Side-by-side comparison cards with confidence filters (*All*, *High 80%+*, *Strong 60%+*, *Possible 40%+*) and Dismiss / Restore controls.
- **Item Details & Claim Verification Flow:** View full descriptions, submit ownership verification details to claim a found item, mark items as returned, reopen reports, or delete entries.
- **My Reports & Demo Reset:** Track items and claims submitted in your browser, with a one-click **Reset Demo Data** button for presentations and demos.
- **Responsive Design:** Works cleanly across mobile phones, tablets, and desktop screens with zero backend or API keys required.

---

## Screenshots

> _Tip: Save screenshots inside a `docs/screenshots/` folder and replace the placeholders below to showcase the live UI on GitHub._

| Screen | Description | Preview |
| :--- | :--- | :---: |
| **Explore Campus Board** | Live stats, search bar, filters, and lost/found item cards | _Coming soon (`docs/screenshots/explore.png`)_ |
| **Smart Matches Hub** | Side-by-side Lost ↔ Found comparisons with score breakdowns | _Coming soon (`docs/screenshots/matches.png`)_ |
| **Report Lost / Found Form** | Guided form with validation and local photo upload preview | _Coming soon (`docs/screenshots/report-form.png`)_ |
| **Item Details & Claim Flow** | Full item view, suggested matches, and verification form | _Coming soon (`docs/screenshots/details.png`)_ |

---

## How the Smart Matching Engine Works

All matching runs instantaneously in the browser via [`src/utils/matching.js`](src/utils/matching.js) using 5 weighted signals (total = **100 points**):

| Signal | Weight | What It Compares |
| :--- | :---: | :--- |
| **Category Match** | 30% | Exact category match (e.g., both `Electronics`, `Keys`, `Bottles`) |
| **Text & Synonyms** | 35% | Cleaned title, description, and spot with campus synonyms (*airpods ≈ earbuds*, *flask ≈ bottle*, *macbook ≈ laptop*, *lanyard ≈ strap*) |
| **Location Proximity** | 15% | Exact building (`15 pts`) or same campus zone (`8 pts`) |
| **Date Closeness** | 10% | Rewards items found on the same day or shortly after being lost |
| **Color & Brand Bonus** | 10% | Automatically extracts and matches colors and popular campus brands |

Matches are classified as **Possible (40–59%)**, **Strong (60–79%)**, or **High Confidence (80–100%)**.

---

## Tech Stack

- **Frontend Framework:** React 18 (JavaScript / ES Modules)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Build Tool:** Vite 6
- **Icons:** Lucide React
- **Persistence:** Browser `localStorage` (no server or database required for Version 1)
- **Hosting:** Ready for Vercel static deployment (`vercel.json` included)

---

## Project Structure

```text
findit/
├── index.html                  # App entry HTML + page title & meta tags
├── package.json                # Dependencies and npm scripts
├── package-lock.json           # Locked dependency versions for reliable builds
├── vite.config.js              # Vite + React + Tailwind CSS v4 config
├── vercel.json                 # Vercel build & SPA routing configuration
├── .gitignore                  # Excludes node_modules, dist, env & OS files
└── src/
    ├── main.jsx                # React root entry point
    ├── index.css               # Tailwind import + subtle animations
    ├── App.jsx                 # Main app shell, state, filters & modals
    ├── data/
    │   ├── constants.js        # Categories, buildings, colors, brands & synonyms
    │   └── seedData.js         # 14 realistic demo campus reports
    ├── utils/
    │   ├── matching.js         # Weighted smart matching engine
    │   ├── storage.js          # localStorage helpers + photo compression
    │   └── formatters.js       # Relative dates, short dates & ID generators
    └── components/
        ├── CategoryIcon.jsx    # Category-to-icon mapper
        ├── ClaimModal.jsx      # Ownership verification claim form
        ├── FilterBar.jsx       # Search bar, status tabs & filter dropdowns
        ├── ItemCard.jsx        # Reusable item preview card
        ├── ItemDetailModal.jsx # Full item view + item-specific matches
        ├── MatchCard.jsx       # Side-by-side Lost <-> Found match card
        ├── MatchesView.jsx     # Smart Matches Hub
        ├── MyReportsView.jsx   # User reports, claims & Reset Demo Data
        ├── Navbar.jsx          # Sticky responsive navigation bar
        ├── ReportForm.jsx      # Lost / Found submission modal
        ├── StatsBar.jsx        # Live dashboard summary cards
        └── Toast.jsx           # Lightweight status notifications
```

---

## Run Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (included with Node.js)

### Steps
```bash
# 1. Install dependencies
npm install

# 2. Start the local development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

Open the local URL shown in your terminal (typically `http://localhost:5173`).

---

## Deploy on Vercel

This repository is pre-configured with [`vercel.json`](vercel.json) so Vercel detects Vite automatically:

1. Push this project folder to a **GitHub** repository.
2. Sign in to [Vercel](https://vercel.com/) with your GitHub account.
3. Click **Add New… → Project** and import your repository.
4. Confirm the detected settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy** — Vercel will build the app and provide a public `https://*.vercel.app` URL.

*(No environment variables or API keys are required.)*

---

## Important Note About Data Storage

Version 1 stores reports, claims, and dismissed matches in each visitor's own browser using **`localStorage`**. That means:
- The site loads instantly with 14 pre-seeded demo campus reports for every visitor.
- When faculty or friends submit a new test report, it saves safely in their browser without affecting anyone else's screen.
- Future upgrades can connect a shared cloud database (such as **Supabase** or **Firebase**) and campus email authentication so all students see the same live feed.

---

## Future Roadmap

- Shared backend database (Supabase / Firebase) for real-time campus-wide syncing
- University email authentication (`@college.edu`) and user accounts
- External AI / vision API integration for photo-based matching
- Email/push notifications when a strong match appears
- Admin moderation dashboard for campus security desks

---

## License

Created for educational and campus demonstration purposes.
