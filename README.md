<div align="center">

<img src="https://img.shields.io/badge/-%E2%9D%A4%EF%B8%8F_MedCare-0f172a?style=for-the-badge&logoColor=white" alt="MedCare" height="40" />

# MedCare — B2B Healthcare Management Platform

**A production-quality healthcare dashboard built as a frontend engineering assignment**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Firebase](https://img.shields.io/badge/Firebase-Auth-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com)
[![Zustand](https://img.shields.io/badge/Zustand-5-brown?style=flat-square)](https://zustand-demo.pmnd.rs)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

<br />

[Features](#-features) · [Tech Stack](#-tech-stack) · [Pages](#-pages) · [Getting Started](#-getting-started) · [Architecture](#-architecture) · [Firebase Setup](#-firebase-setup)

</div>

---

## Overview

MedCare is a **B2B SaaS healthcare management platform** that demonstrates advanced frontend engineering — real-time patient monitoring, multi-view data presentation, role-based navigation, and push notifications via Service Workers. Built to reflect the architecture and UX expectations of a modern healthcare enterprise product.

> Built for the [Raga AI](https://raga.ai) frontend engineering assignment. The brief required React + TypeScript, Firebase Authentication, Service Worker notifications, and four pages including a Patient Details view with grid/list toggle.

---

## ✨ Features

### 🔐 Authentication
- Email/password login via **Firebase Authentication**
- **Google OAuth** sign-in with one click
- **Demo Mode** — enter the full dashboard instantly without a Firebase project
- Protected routes — unauthenticated users are redirected to login
- Persistent auth state via `onAuthStateChanged`

### 🔔 Service Worker & Notifications
- Service Worker (`sw.js`) registered on login
- **Browser permission request** on first login
- **OS-level push notifications** fired from:
  - Dashboard → "Trigger Test Alert" button
  - Patient Details → per-patient "Send Alert" action
- Notification click handler — focuses the open tab or reopens the app
- **Static asset caching** — app shell cached for offline resilience
- Cache-first strategy with background network revalidation

### 📊 Dashboard
- 8 real-time KPI stat cards (total patients, critical count, appointments, bed occupancy, admissions/discharges, avg stay, staff on duty)
- **Area chart** — 6-month admissions vs. discharges trend (Recharts)
- **Department occupancy** progress bars with colour-coded thresholds
- Critical patient list with one-click alert trigger
- Live "System Online" status indicator

### 📈 Analytics
- 4 performance metrics with week-over-week change badges
- **Bar chart** — monthly patient volume (admissions vs. discharges)
- **Line chart** — revenue trend in USD
- **Donut chart** — patient status distribution
- **Pie chart** — gender distribution
- **Radar chart** — ward occupancy across all departments
- Department performance table with inline occupancy bars

### 🧑‍⚕️ Patient Details
- 12 patients with rich metadata (condition, ward, room, doctor, blood type, insurance, alerts)
- **Grid View** — card-based layout with avatar, status badge, and alert indicators
- **List View** — compact table with inline phone/email/alert actions
- **Instant toggle** between views (persisted in Zustand store)
- **Status filter chips** — filter by Stable / Recovering / Critical / Discharged
- **Global search** — searches across name, condition, doctor, ward, and patient ID
- Per-patient alert button fires a real browser notification

### 🗂️ App-Wide
- Collapsible sidebar with active route highlighting
- Notification bell with unread count badge, per-item mark-read, mark-all-read
- Sticky header with live date, global search input, and system status
- Fully responsive layout (mobile → desktop)
- Code-split bundles (Firebase, Recharts, React, Zustand in separate chunks)

---

## 🛠 Tech Stack

| Category | Technology |
|---|---|
| **Framework** | React 19 + TypeScript 6 |
| **Build Tool** | Vite 8 |
| **Styling** | Tailwind CSS v4 (CSS-native config, `@tailwindcss/vite` plugin) |
| **State Management** | Zustand 5 |
| **Routing** | React Router v7 |
| **Authentication** | Firebase Auth 12 (Email/Password + Google OAuth) |
| **Charts** | Recharts 3 (Area, Bar, Line, Pie, Radar) |
| **Icons** | Lucide React |
| **Date Formatting** | date-fns |
| **Notifications** | Service Worker API + `showNotification()` |
| **Caching** | Cache Storage API (cache-first strategy) |

---

## 📄 Pages

### Login
Split-panel layout. Left side: branded hero with live stats. Right side: form with email/password, Google OAuth, and a one-click demo mode that bypasses Firebase entirely.

### Dashboard (Home)
Command centre view. KPI cards across the top, an area chart showing 6-month patient flow trends, a department occupancy sidebar, and a pinned critical patients table. The "Trigger Test Alert" button fires a real OS notification to demonstrate the Service Worker integration.

### Analytics
Deep-dive data page. Six chart types (bar, line, donut, pie, radar, table) covering patient volume, revenue, status distribution, gender split, and ward occupancy. Metric cards show period-over-period change percentages.

### Patient Details
Registry of all patients. **Grid view** renders rich cards; **list view** renders a compact data table. Both views react to the same status filter and global search. Each patient has a bell action that fires a named OS notification.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/abhimajeti24/B2BHealthcareUI2.git
cd B2BHealthcareUI2

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Quick Demo (no setup required)

On the login screen, click **"Enter Demo Dashboard →"** — no Firebase project needed. All pages, charts, notifications, and view toggles are fully functional in demo mode.

---

## 🔥 Firebase Setup

For real authentication (optional — demo mode works without it):

**1. Create a Firebase project**
- Go to [console.firebase.google.com](https://console.firebase.google.com) → Add project
- Build → Authentication → Get started
- Enable **Email/Password** and **Google** sign-in providers
- Add a test user under the Users tab

**2. Get your config**
- Project Settings → Your Apps → Web App → SDK setup
- Copy the `firebaseConfig` object

**3. Create `.env.local`**

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**4. Restart the dev server** — the login form will now use real Firebase auth.

---

## 🏗 Architecture

```
src/
├── components/
│   ├── layout/
│   │   ├── Layout.tsx          # Root shell — sidebar + header + <Outlet>
│   │   ├── Sidebar.tsx         # Collapsible nav with active route highlight
│   │   └── Header.tsx          # Sticky header — search, notifications, status
│   └── ui/
│       └── ProtectedRoute.tsx  # Auth guard (Firebase user OR demo-mode flag)
│
├── pages/
│   ├── Login.tsx               # Firebase auth + demo mode
│   ├── Dashboard.tsx           # KPI cards + charts + critical patients
│   ├── Analytics.tsx           # Six chart types + department table
│   └── PatientDetails.tsx      # Grid/List toggle + filter + search
│
├── store/
│   ├── authStore.ts            # Zustand — Firebase user, loading state
│   └── appStore.ts             # Zustand — notifications, view mode, search, sidebar
│
├── services/
│   ├── firebase.ts             # Firebase init, auth helpers
│   └── notifications.ts        # SW registration, permission, showNotification()
│
├── hooks/
│   └── useAuth.ts              # onAuthStateChanged → Zustand sync
│
├── data/
│   └── mockData.ts             # 12 patients, stats, analytics, departments
│
└── types/
    └── index.ts                # Patient, Notification, DashboardStats, etc.

public/
└── sw.js                       # Service Worker — install, fetch, push, click
```

### State Flow

```
Firebase onAuthStateChanged
    └─→ useAuthStore (Zustand)
            └─→ ProtectedRoute (allow or redirect)

User action (button click)
    └─→ schedulePatientAlertNotification()
            └─→ navigator.serviceWorker.ready
                    └─→ reg.showNotification()   ← OS notification appears
    └─→ addNotification()
            └─→ useAppStore (Zustand)
                    └─→ Header bell badge updates instantly
```

---

## 📦 Build

```bash
# Type-check + production build
npm run build

# Preview the production build locally
npm run preview
```

Output goes to `dist/`. Bundles are code-split into four chunks:

| Chunk | Contents |
|---|---|
| `vendor` | React, React DOM, React Router |
| `firebase` | Firebase SDK |
| `charts` | Recharts |
| `state` | Zustand |
| `index` | Application code |

---

## 🌐 Deployment

The `dist/` folder is a static site — deploy anywhere:

**Vercel** (recommended)
```bash
npx vercel --prod
```

**Netlify**
```bash
npx netlify deploy --prod --dir=dist
```

**Firebase Hosting**
```bash
npm install -g firebase-tools
firebase login
firebase init hosting   # public dir: dist, SPA: yes
firebase deploy
```

> Notifications require HTTPS in production — all three platforms above provide it automatically.

---

## 🔔 Testing Notifications

1. Run `npm run dev` and open [http://localhost:5173](http://localhost:5173)
2. Log in (Demo Mode is fine)
3. Click **Allow** when the browser asks for notification permission
4. On the Dashboard, click **Trigger Test Alert** — an OS notification appears
5. On the Patients page (grid view), click the **bell icon** on any patient card

> If you previously clicked "Block" on localhost: address bar → lock icon → Notifications → Reset to default → refresh.

---

## 📋 Assignment Checklist

| Requirement | Status |
|---|---|
| React + TypeScript | ✅ React 19, TypeScript 6, strict mode |
| Firebase Authentication | ✅ Email/password + Google OAuth + demo mode |
| Service Worker | ✅ Registered on login, caches assets, handles push + click events |
| Browser Notifications | ✅ OS-level via `showNotification()`, full permission flow |
| Login Page | ✅ Split-panel, branded, with error handling |
| Home / Dashboard | ✅ KPI cards, area chart, department occupancy, critical patients |
| Analytics Page | ✅ 6 chart types, metric cards, department performance table |
| Patient Details Page | ✅ Grid view + List view with instant toggle |
| Grid ↔ List Toggle | ✅ Button pair, persisted in Zustand global store |
| State Management | ✅ Zustand (auth store + app store) |
| Responsive UI | ✅ Mobile through desktop |

---

<div align="center">

Built with React, TypeScript, and Firebase · Designed for B2B SaaS healthcare environments

</div>
