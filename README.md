# 💰 FinFlow — Finance Dashboard

A clean, interactive, and fully responsive financial dashboard built with **React 18**, **Tailwind CSS**, and **Recharts**.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Setup

```bash
# 1. Navigate into the project
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Open in browser
# → http://localhost:5173
```

---

## 📁 Project Structure

```
finance-dashboard/
├── src/
│   ├── components/
│   │   ├── charts/        # Recharts wrappers (area, bar, pie)
│   │   ├── layout/        # Sidebar, Header, Layout
│   │   └── ui/            # SummaryCard, TransactionModal
│   ├── context/
│   │   └── AppContext.jsx # Global state via useReducer + localStorage
│   ├── data/
│   │   └── transactions.js # 71 mock transactions across 6 months
│   ├── pages/
│   │   ├── Overview.jsx    # Dashboard home
│   │   ├── Transactions.jsx# Full table with filters + CRUD
│   │   ├── Insights.jsx    # Analytics & patterns
│   │   └── Settings.jsx    # Role switcher, theme, data tools
│   ├── utils/
│   │   └── helpers.js      # formatCurrency, getMonthlyData, etc.
│   ├── App.jsx             # Router setup
│   ├── main.jsx            # React entry point
│   └── index.css           # Tailwind + custom globals
├── index.html
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## ✨ Features

### 1. Dashboard Overview (`/`)
- Summary cards: Total Balance, Total Income, Total Expenses, Savings Rate
- Balance Trend — area chart (income vs expenses over time)
- Spending Breakdown — donut pie chart by category
- Monthly Comparison — bar chart
- Recent Activity — last 5 transactions

### 2. Transactions (`/transactions`)
- Full sortable table (date, description, amount)
- Filter by: search text, type (income/expense), category, month
- Admin: Add / Edit / Delete transactions via modal
- Export to CSV
- Inline totals footer

### 3. Insights (`/insights`)
- 6 insight cards: top category, savings rate, MoM change, best month, etc.
- Net Savings trend (area chart)
- Spending distribution (pie chart)
- Full category breakdown with progress bars
- Monthly summary table with savings rate badges

### 4. Settings (`/settings`)
- **Role Management** — switch between Admin and Viewer roles
- **Dark Mode** toggle
- **Data Management** — export JSON, reset to defaults, clear all
- About panel

---

## 🔐 Role-Based UI (RBAC)

| Feature              | Admin | Viewer |
|----------------------|-------|--------|
| View transactions    | ✅    | ✅     |
| Add transaction      | ✅    | ❌     |
| Edit transaction     | ✅    | ❌     |
| Delete transaction   | ✅    | ❌     |
| Export CSV/JSON      | ✅    | ✅     |
| Change role          | ✅    | ✅     |

Switch roles in **Settings** or via the sidebar badge. Role is persisted via localStorage.

---

## 🗃️ State Management

All state is managed in `AppContext.jsx` using React's `useReducer` hook:

- **transactions** — array of all transaction objects
- **role** — `'admin'` | `'viewer'`
- **darkMode** — boolean
- **filters** — `{ search, type, category, month }`
- **sort** — `{ field, direction }`

State is persisted to `localStorage` automatically on every change.

Custom hooks:
- `useApp()` — access state + dispatch
- `useFilteredTransactions()` — filtered + sorted transactions
- `useSummary()` — income / expenses / balance totals

---

## 🎨 Design Choices

- **Theme**: Deep obsidian dark with emerald + violet accents — professional, financial, trustworthy
- **Font**: Playfair Display (headings) + DM Sans (body) + JetBrains Mono (numbers)
- **Glass morphism** cards with subtle backdrop blur
- **Micro-animations**: fade-in, slide-up on mount; hover lift on cards
- **Responsive**: works on mobile, tablet, and desktop
- Currency formatted in **Indian Rupees (₹)** with `en-IN` locale

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| React Router v6 | Client-side routing |
| Tailwind CSS v3 | Utility-first styling |
| Recharts | Charts (area, bar, pie) |
| Lucide React | Icon set |
| Vite | Build tool |
| localStorage | Data persistence |

---

## 📦 Build for Production

```bash
npm run build
# Output in /dist
npm run preview  # Preview production build locally
```
