# FindIt — Campus Lost & Found System

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

A responsive single-page web application that helps college students report lost and found campus belongings and automatically discovers similar reports using a **transparent, client-side weighted matching algorithm**.

- **Live Demo:** https://find-it-ai-campus-lost-found.vercel.app
- **Source Code:** https://github.com/siddhantBhandari-2006/FindIt-AI-Campus-Lost-Found
- **Developer:** Siddhant Bhandari

---

## Table of Contents

- [Problem Statement](#problem-statement)
- [Project Objectives](#project-objectives)
- [Main Features](#main-features)
- [Application Screenshots](#application-screenshots)
- [Technology Stack](#technology-stack)
- [Architecture Overview](#architecture-overview)
- [How the Matching Algorithm Works](#how-the-matching-algorithm-works)
- [Project Folder Structure](#project-folder-structure)
- [Installation & Setup](#installation--setup)
- [How to Run Locally](#how-to-run-locally)
- [Deployment Information](#deployment-information)
- [Current Limitations](#current-limitations)
- [Future Improvements](#future-improvements)
- [Developer Credits](#developer-credits)

---

## Problem Statement

On most college campuses, lost and found reports are scattered across informal WhatsApp groups, physical notice boards, and separate department desks. When a student loses an ID card, bottle, charger, or pair of earbuds, there is no single organized place to search, filter, or compare lost reports against items that others have already found. As a result, matching items often go unnoticed for days—or are never returned to their owners.

---

## Project Objectives

1. **Centralize campus reports** in one clean, searchable, mobile-friendly dashboard.
2. **Simplify reporting** for both lost and found items with guided forms, validation, and optional photo previews.
3. **Automatically surface likely pairs** between open lost and found reports without requiring manual scrolling through every listing.
4. **Explain every match transparently** by showing a percentage score, matched keywords, human-readable reasons, and a per-signal breakdown.
5. **Run with zero setup friction** as a self-contained frontend portfolio application using browser `localStorage` and pre-loaded sample data.

---

## Main Features

- **Explore Campus Board**
  - Hero banner with quick **I Lost Something** and **I Found Something** action buttons.
  - Four live clickable summary cards (*Open Lost*, *Open Found*, *Smart Matches*, *Items Returned*).
  - High-confidence match banner that links directly to the Smart Matches view when strong pairs exist.
  - Full-text search across title, description, category, building, specific spot, color, brand, and reporter name.
  - Filters for **Status** (*All Reports*, *Lost*, *Found*, *Returned*), **Category** (9 categories), **Campus Location** (13 buildings), and **Sort** (*Newest First*, *Oldest First*, *Most Matches*).
- **Report Lost & Found Items Modal**
  - Switch cleanly between **Lost** and **Found** reports inside one reusable modal.
  - Inline validation for title, description, date, contact name, and contact info.
  - Optional specific spot, primary color (18 options), and brand inputs to improve match quality.
  - Optional photo upload with validation (image type only, max `6 MB`) and automatic client-side resizing/compression via HTML5 `<canvas>` before saving to `localStorage`.
  - Immediately checks the newly created report against existing open reports and opens its detail view with a toast summary if matches are detected.
- **Smart Matches Hub**
  - Displays side-by-side **Lost ↔ Found** match pairs ranked from highest to lowest score.
  - Filters by confidence threshold (*All Matches*, *High 80%+*, *Strong 60%+*, *Possible 40%+*) and category.
  - Expandable **Score Breakdown** showing earned points vs. maximum points for each of the 5 matching signals.
  - **Dismiss** button to hide false-positive pairs and a **Restore dismissed** button to bring them back anytime.
- **Item Details & Claim Verification Flow**
  - Full item view with photo or styled category icon placeholder, metadata grid, and contact details.
  - Ranked list of suggested matches specific to the selected item.
  - **Claim Verification Modal** where a student enters their name, contact info, and a unique verifying detail; submitting a claim records the request locally and updates an open item's status to `claimed`.
  - Controls to **Mark as Returned**, **Reopen Report**, or **Delete** any report.
- **My Reports & Demo Reset**
  - Lists all reports submitted in the current browser (`isMine: true`) and all verification claims submitted locally.
  - Includes a one-click **Reset Demo Data** button to restore the 14 default sample campus reports and clear local claims/dismissals.
- **Responsive UI & Feedback**
  - Sticky navigation bar with live badge counts and a collapsible mobile menu.
  - Toast notifications (`success`, `info`, `error`) for user actions.
  - Friendly empty states with quick filter-reset or report CTAs.

---

## Application Screenshots

> _Screenshots can be added to a `docs/screenshots/` folder and linked below once captured from the live site._

| View | What It Shows | Screenshot |
| :--- | :--- | :---: |
| **Explore Campus Board** | Hero section, live stats, search/filter bar, and responsive item card grid | _Add `docs/screenshots/explore.png`_ |
| **Smart Matches Hub** | Side-by-side Lost ↔ Found comparisons, confidence badges, and score breakdown | _Add `docs/screenshots/matches.png`_ |
| **Report Lost / Found Form** | Toggleable form with validation, color/brand fields, and image upload preview | _Add `docs/screenshots/report-form.png`_ |
| **Item Details & Claim Flow** | Detailed item modal, suggested matches, and ownership verification dialog | _Add `docs/screenshots/details.png`_ |

To add screenshots later:
1. Create a `docs/screenshots/` folder in the project root.
2. Save your screenshots as PNG files matching the filenames above.
3. Replace each italic placeholder with standard Markdown, for example:
   `![Explore Campus Board](docs/screenshots/explore.png)`

---

## Technology Stack

| Layer | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **UI Library** | React | `^18.3.1` | Component-based interface and hooks (`useState`, `useEffect`, `useMemo`, `useRef`) |
| **Language** | JavaScript (ES Modules) | ES2022+ | Application logic, state management, and matching engine |
| **Styling** | Tailwind CSS (`@tailwindcss/vite`) | `^4.0.9` | Utility-first responsive layout and visual design |
| **Build Tool** | Vite (`@vitejs/plugin-react`) | `^6.2.0` | Fast local dev server, HMR, and production bundling |
| **Icons** | Lucide React | `^0.469.0` | Clean SVG icons across navigation, cards, forms, and modals |
| **Typography** | Google Fonts | — | *Plus Jakarta Sans* (headings) and *Inter* (body text) |
| **Client Persistence** | Browser `localStorage` API | Native | Persists reports, claims, and dismissed matches in the user's browser |
| **Image Processing** | HTML5 `<canvas>` + `FileReader` | Native | Client-side photo resizing and JPEG compression |
| **Hosting** | Vercel | — | Static frontend hosting configured via `vercel.json` |

> **No Backend / Database:** This project currently has **no backend server**, **no external database**, **no authentication service**, and **no external AI APIs**. Everything runs purely in the user's browser.

---

## Architecture Overview

FindIt uses a **layered, frontend-only Single-Page Application (SPA)** architecture. All UI components live under `src/components/`, static configuration and demo data live under `src/data/`, and pure business logic (matching, storage, formatting) lives under `src/utils/`.

```mermaid
flowchart TD
    User["Student / Visitor (Browser)"] --> Nav["Navbar & Modals"]
    Nav --> App["src/App.jsx (Central State & Derived Views)"]

    App --> Explore["Explore View (StatsBar + FilterBar + ItemCard Grid)"]
    App --> Matches["MatchesView (MatchCard Pairs & Breakdown)"]
    App --> Mine["MyReportsView (User Items & Claims)"]

    App --> Matcher["src/utils/matching.js (Rule-Based Matching Engine)"]
    Constants["src/data/constants.js (Categories, Zones, Brands, Synonyms)"] --> Matcher
    Matcher --> App

    App <--> Storage["src/utils/storage.js (localStorage + Image Compression)"]
    Seed["src/data/seedData.js (14 Demo Reports)"] --> Storage
    Storage <--> BrowserStore["Browser localStorage (3 Keys)"]
```

### Key Architectural Decisions Found in the Source Code

1. **Centralized State in `src/App.jsx`:**
   - Primary state stored via `useState`: `items`, `dismissedMatchIds`, and `claims` (lazy-initialized from `localStorage`).
   - UI state: `activeView` (`'explore' | 'matches' | 'my-reports'`), `reportModalType`, `selectedItemId`, `claimTargetItem`, `toast`, and filter/sort controls.
   - View switching uses React state rather than a URL routing library (no `react-router`).
2. **Derived Data via `useMemo`:**
   - `itemsById` builds a `Map` for constant-time item lookups.
   - `allMatches` recomputes matches automatically whenever `items` or `dismissedMatchIds` change.
   - `matchCountByItem`, `topScoreByItem`, `stats`, `filteredItems`, `myItems`, and `selectedItemMatches` are all derived—avoiding duplicated/stale state.
3. **Browser Persistence (`src/utils/storage.js`):**
   - Three `localStorage` keys are synced automatically via `useEffect`:
     - `findit_items_v1` — all lost, found, and returned item objects (seeded with 14 demo reports on first load).
     - `findit_dismissed_matches_v1` — array of dismissed match pair IDs (`lostId__foundId`).
     - `findit_claims_v1` — array of submitted verification claim objects.
   - Uploaded photos are compressed client-side (`maxWidth = 720`, JPEG quality `0.72`) into data URLs so they fit more easily inside `localStorage`.
4. **Decoupled Matching Module (`src/utils/matching.js`):**
   - Pure JavaScript module with no React dependency, making it easy to unit-test with Node.js or replace later with a backend API.

### Data Models

**Item Report Object** (stored in `findit_items_v1`):
```javascript
{
  id: "item-101",
  type: "lost", // "lost" | "found"
  status: "open", // "open" | "claimed" | "returned"
  title: "Matte Black Hydro Flask Bottle",
  category: "Bottles",
  description: "32oz matte black insulated stainless steel water bottle...",
  location: "Central Library",
  specificSpot: "2nd floor quiet study area",
  date: "2026-12-23",
  color: "Black",
  brand: "Hydro Flask",
  image: null, // JPEG data URL if photo uploaded, otherwise null
  contactName: "Maya Patel",
  contactInfo: "maya.patel@campus.edu",
  isMine: false, // true for items created in the current browser
  createdAt: "2026-12-23T14:30:00.000Z"
}
```

**Match Result Object** (computed dynamically by `scoreMatchPair()`):
```javascript
{
  id: "item-101__item-201",
  lostItemId: "item-101",
  foundItemId: "item-201",
  score: 81, // clamped 0–100
  confidence: "high", // "possible" (40–59) | "strong" (60–79) | "high" (80–100)
  reasons: ["Same category: Bottles", "Matching words: ..."],
  matchedKeywords: ["black", "bottle", "insulated", "mountain", "sticker"],
  breakdown: {
    category: { earned: 30, max: 30 },
    text: { earned: 21, max: 35 },
    location: { earned: 15, max: 15 },
    date: { earned: 10, max: 10 },
    details: { earned: 5, max: 10 }
  }
}
```

---

## How the Matching Algorithm Works

> **Important Technical Note:** Although the project name and repository reference "AI-Powered", the **current implementation does not use machine learning, neural networks, LLMs, vector embeddings, image recognition, or any external AI API**. It uses a **deterministic, rule-based weighted scoring algorithm** implemented in plain JavaScript inside [`src/utils/matching.js`](src/utils/matching.js).

Whenever `computeAllMatches(items, dismissedMatchIds)` runs, it compares every **`open` lost item** against every **`open` found item** (skipping dismissed pairs) across **5 weighted signals** totaling **100 points**:

| Signal | Max Points | Exact Logic in `src/utils/matching.js` |
| :--- | :---: | :--- |
| **1. Category Match** | `30` | Exact category string match awards `30` points; otherwise `0`. |
| **2. Text & Synonym Similarity** | `35` | Tokenizes `title + description + specificSpot`, normalizes 7 multi-word phrases (e.g., `hydro flask` → `hydroflask`, `water bottle` → `waterbottle`), removes punctuation, filters **97 stop words** and tokens shorter than 3 characters (keeping `id` and `ti`), maps **26 synonym groups** to canonical words (e.g., `airpods` → `earbuds`, `flask` → `bottle`), and applies light singularization. Scores overlap using `0.45 × Jaccard + 0.55 × OverlapCoefficient`, scaled to `0–35`. |
| **3. Location Proximity** | `15` | Same campus building awards `15` points. Different buildings within the same **campus zone** (6 zones covering 13 buildings) award `8` points; otherwise `0`. |
| **4. Date Closeness** | `10` *(min `-6`)* | Uses `foundDate − lostDate` in days: `0–1` days = `10`; `2–3` days = `8`; `4–7` days = `5`; `8–14` days = `2`; `-1` day = `6`; `< -1` days (found well before reported lost) = **`-6` penalty**. |
| **5. Color & Brand Bonus** | `10` | Combines form fields with colors (`18` options) and brands (`43` known campus brands) detected in item text. Awards `5` points for at least one matching color and `5` points for at least one matching brand. |

### Score Clamping & Confidence Levels

- Total score is clamped between `0` and `100`.
- Pairs scoring **below `40`** are filtered out.
- Remaining pairs are ranked descending and labeled:
  - **`40–59%`** → **Possible Match**
  - **`60–79%`** → **Strong Match**
  - **`80–100%`** → **High Confidence**

### Campus Zones Used for Proximity Matching

| Zone | Buildings |
| :--- | :--- |
| `academic-north` | Central Library, Science Building |
| `academic-east` | Engineering Hall, Computer Lab Center |
| `central` | Student Union, Cafeteria, Campus Quad |
| `west` | Rec Center & Gym, Sports Field |
| `residence` | North Dorms, South Dorms |
| `perimeter` | Main Parking Lot, Bus Stop / Main Gate |

### Sample Output on the 14 Pre-Seeded Demo Items

With the default seed data in `src/data/seedData.js` (5 open pairs, 2 unmatched open items, 2 returned items), the algorithm produces **5 ranked matches** and **0 false positives** for the unmatched items (*TI-84 Calculator* and *Tortoiseshell Glasses*):
- High Confidence (`80%+`): *Honda Car Key on Blue Lanyard* ↔ *Car Key Fob with Navy Lanyard*, *Matte Black Hydro Flask Bottle* ↔ *Black Insulated Water Bottle w/ Sticker*
- Strong Match (`60–79%`): *Apple AirPods Pro in Clear Case* ↔ *White Earbuds in Clear Protective Case*, *Olive Green JanSport Backpack* ↔ *Green Canvas Backpack w/ Math Book*
- Possible Match (`40–59%`): *Student ID Card – Aarav Sharma* ↔ *Campus ID Pass in Dark Sleeve*

*(Exact scores vary by a few points depending on the current date offset if dates differ, though `seedData.js` uses relative `daysAgo()` dates so day differences stay constant.)*

---

## Project Folder Structure

```text
FindIt-AI-Campus-Lost-Found/
├── .gitignore                  # Excludes node_modules, dist, env, keys & OS files
├── index.html                  # HTML entry point, inline SVG favicon & meta/OG tags
├── package.json                # Project metadata, dependencies & npm scripts
├── package-lock.json           # Exact locked dependency tree
├── README.md                   # Project documentation
├── vercel.json                 # Vercel Vite build & SPA rewrite config
├── vite.config.js              # Vite + React + Tailwind CSS v4 plugin setup
└── src/
    ├── main.jsx                # React root renderer
    ├── index.css               # Tailwind CSS v4 import & custom keyframe animations
    ├── App.jsx                 # Central state, derived data, views, modals & toasts
    ├── data/
    │   ├── constants.js        # 9 categories, 13 locations/6 zones, 18 colors, 43 brands, 97 stop words, 26 synonym groups
    │   └── seedData.js         # 14 pre-seeded campus lost & found reports
    ├── utils/
    │   ├── matching.js         # Deterministic weighted matching engine
    │   ├── storage.js          # localStorage read/write/reset + canvas image compression
    │   └── formatters.js       # Relative date, short date, ID generator & initials helper
    └── components/
        ├── CategoryIcon.jsx    # Maps each item category to a Lucide icon
        ├── ClaimModal.jsx      # Ownership verification form modal
        ├── FilterBar.jsx       # Search input, status tabs, dropdowns & sort control
        ├── ItemCard.jsx        # Reusable card showing photo/icon, badges & top match
        ├── ItemDetailModal.jsx # Full item details, claims list, actions & matches
        ├── MatchCard.jsx       # Side-by-side Lost <-> Found pair + expandable breakdown
        ├── MatchesView.jsx     # Smart Matches Hub with confidence & category filters
        ├── MyReportsView.jsx   # User-submitted items, claims & Reset Demo Data button
        ├── Navbar.jsx          # Sticky responsive navigation bar with live badges
        ├── ReportForm.jsx      # Lost/Found modal form with validation & image upload
        ├── StatsBar.jsx        # 4 clickable summary stat cards
        └── Toast.jsx           # Temporary notification popup
```

---

## Installation & Setup

### Prerequisites
- **Node.js** `v18+` (includes `npm`)
- **Git**

### Setup Steps
```bash
# 1. Clone the repository
git clone https://github.com/siddhantBhandari-2006/FindIt-AI-Campus-Lost-Found.git

# 2. Move into the project folder
cd FindIt-AI-Campus-Lost-Found

# 3. Install dependencies
npm install
```

No `.env` file or API keys are required.

---

## How to Run Locally

```bash
# Start the Vite development server (with Hot Module Replacement)
npm run dev
```

Open the local URL printed in your terminal (typically `http://localhost:5173`).

### Other Available Scripts

```bash
# Create an optimized production build in dist/
npm run build

# Preview the production dist/ bundle locally
npm run preview
```

---

## Deployment Information

- **Platform:** [Vercel](https://vercel.com/)
- **Live URL:** https://find-it-ai-campus-lost-found.vercel.app
- **Configuration File:** [`vercel.json`](vercel.json)
  - `framework`: `vite`
  - `buildCommand`: `npm run build`
  - `outputDirectory`: `dist`
  - `rewrites`: Routes all incoming paths (`/(.*)`) to `/index.html` for reliable SPA fallback handling.
- **Environment Variables:** None required.
- **Automatic Deployments:** Pushing commits to the `main` branch on GitHub triggers automatic rebuilds on Vercel.

---

## Current Limitations

Being transparent about what Version 1 does—and does not—support:

1. **`localStorage`-Only Persistence (No Shared Backend or Database):** All reports, claims, and dismissed matches are stored locally in each visitor's own browser. A report submitted on one device will **not** appear on another user's device, and clearing browser data resets the app back to the 14 demo reports.
2. **Browser Storage Quota:** `localStorage` is typically limited to ~5 MB per origin. Although uploaded photos are compressed (`maxWidth = 720`, JPEG `0.72`), storing many high-detail photos can fill storage; when full, `saveItems()` catches the quota error and returns `false` without displaying a dedicated storage-warning banner.
3. **Rule-Based Matching (Not ML / Real AI):** Matching relies on hand-crafted keyword, synonym, location-zone, date, and color/brand rules. It cannot understand arbitrary paraphrases outside its 26 synonym groups, and it does **not** analyze uploaded images.
4. **No User Authentication or Authorization:** There is no sign-up, login, or university email check. `My Reports` simply filters items flagged `isMine: true` in local browser state, and any visitor can delete or mark any item as returned in their own browser copy.
5. **No Real Notifications or Messaging:** Submitting a claim saves it locally and marks an open item as `claimed`, but does not send emails, SMS messages, or push notifications to the finder.
6. **Public Contact Details in Local Records:** Reporter names and contact strings are displayed directly in the item detail modal without server-side privacy masking.
7. **State-Based Navigation (No URL Deep Links):** Because views switch via React state instead of URL routes, refreshing the page always returns to the **Explore** view, and individual items or matches do not have shareable URLs.
8. **Claimed Items Stay Under Lost/Found Tabs:** In `App.jsx`, the `Lost` and `Found` status tabs exclude only `returned` items, so `claimed` items remain visible there until marked `returned`.

---

## Future Improvements

- **Shared Cloud Backend & Database:** Integrate Supabase or Firebase so all students on campus see the same real-time lost and found feed.
- **Campus Authentication:** Add university email sign-in (`@college.edu`) and role-based permissions so only owners or admins can edit/delete reports.
- **Cloud Image Storage:** Store uploaded photos in object storage (e.g., Supabase Storage / Cloudinary) instead of `localStorage` data URLs.
- **Semantic & Vision AI Matching:** Optionally integrate embedding-based text similarity and image recognition models to catch paraphrased descriptions and visually similar items.
- **URL Routing & Deep Linking:** Add React Router so individual items and the Smart Matches view have shareable links.
- **Notifications & Admin Desk View:** Send email/push alerts on high-confidence matches and provide a moderation queue for campus security desks.
- **Dark Mode & Automated Tests:** Add theme switching plus unit/integration tests (e.g., Vitest + React Testing Library).

---

## Developer Credits

Developed by **Siddhant Bhandari**

- **GitHub:** [@siddhantBhandari-2006](https://github.com/siddhantBhandari-2006)
- **Repository:** [FindIt-AI-Campus-Lost-Found](https://github.com/siddhantBhandari-2006/FindIt-AI-Campus-Lost-Found)
- **Live Website:** [find-it-ai-campus-lost-found.vercel.app](https://find-it-ai-campus-lost-found.vercel.app)

---

_Built for learning, portfolio showcase, and campus problem-solving._
