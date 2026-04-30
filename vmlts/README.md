# VMLTS — Virtual Market Learning & Trading Simulator

A React + TypeScript frontend for a gamified financial markets learning platform.

---

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** (dev server & bundler)
- **CSS Modules** (scoped per component)
- **lightweight-charts** (TradingView charts — ready to wire in)
- **react-router-dom** (installed, extend as needed)

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

---

## Demo Accounts

| Role    | Email             | Password  |
|---------|-------------------|-----------|
| Learner | user@vmlts.com    | user123   |
| Admin   | admin@vmlts.com   | admin123  |

> **Note:** The admin demo pill is hidden on the login screen for security.
> To reveal it, **tap the VMLTS logo 5 times** on the login screen.
> The admin pill will appear beside the learner pill.
> This simulates role-based routing — in production, roles are fetched from the database after authentication.

---

## Project Structure

```
src/
├── context/
│   └── AuthContext.tsx        # Role-based auth (login/logout/role state)
├── components/
│   ├── BottomNav.tsx          # Shared bottom navigation bar
│   ├── BottomNav.module.css
│   └── Icons.tsx              # All SVG icons
├── pages/
│   ├── SplashScreen.tsx       # Animated splash
│   ├── LoginScreen.tsx        # Login with hidden admin unlock
│   ├── LearnerLayout.tsx      # Learner shell (Home/Markets/Learn/Profile)
│   ├── AdminLayout.tsx        # Admin shell (Dashboard/Users/Content)
│   ├── Layout.module.css      # Shared shell styles
│   └── tabs/
│       ├── HomeTab.tsx              # Portfolio balance + watchlist
│       ├── MarketsTab.tsx           # Chart + market cards + buy/sell
│       ├── LearnTab.tsx             # Learn & Challenge sub-tabs
│       ├── ProfileTab.tsx           # Portfolio + Risk Profile + Sign Out
│       ├── AdminDashTab.tsx         # Admin stats + quick actions
│       ├── AdminUsersTab.tsx        # User list with search
│       └── AdminContentTab.tsx      # Lesson & challenge management
├── types/
│   ├── index.ts               # TypeScript interfaces
│   └── mockData.ts            # All mock data
├── App.tsx                    # Root — routes between splash/login/learner/admin
├── main.tsx                   # React entry point
└── index.css                  # Global CSS variables & resets
```

---

## Connecting a Real Backend

Replace the mock accounts in `src/context/AuthContext.tsx`:

```ts
// Current (mock)
const ACCOUNTS = {
  'user@vmlts.com':  { password: 'user123',  role: 'learner' },
  'admin@vmlts.com': { password: 'admin123', role: 'admin'   },
}

// Production — replace login() with:
const response = await fetch('/api/auth/login', {
  method: 'POST',
  body: JSON.stringify({ email, password }),
})
const { role, token } = await response.json()
// Store token, set role
```

Replace mock data in `src/types/mockData.ts` with real API calls using `fetch` or `axios`.

---

## Build for Production

```bash
npm run build
# Output in /dist — deploy to Vercel, Netlify, or any static host
```
