# FinanceFlow 💰

A clean, modern **Personal Finance Dashboard** built with React, Tailwind CSS, and Recharts.

## ✨ Features

### Dashboard Overview
- **Summary Cards** — Total Balance, Total Income, Total Expenses (gradient cards with animations)
- **Balance Trend Chart** — Area chart showing monthly Income, Expenses & Balance
- **Spending Breakdown** — Donut pie chart by category
- **Insights Panel** — Highest spending category, current & last month expenses, trend indicator

### Transactions
- Full table with Date, Description, Category, Type (Income/Expense), and Amount
- **Search** by description
- **Filter** by type (Income/Expense/All) and category
- **Sort** by date or amount (click to toggle asc/desc)
- **Export to CSV** button
- **Add Transaction** modal (Admin role only) with validation

### Role-Based UI
| Role    | Can View | Can Add | Can Delete |
|---------|----------|---------|------------|
| Admin   | ✅       | ✅      | ✅         |
| Viewer  | ✅       | ❌      | ❌         |

> Switch roles via the dropdown in the top-right corner.

### Dark Mode
Click the 🌙 / ☀️ button in the navbar to toggle dark mode. Preference is saved to `localStorage`.

### LocalStorage Persistence
All transactions and preferences are saved automatically.

---

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

The app will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── common/           # Card, Button, Input
│   ├── dashboard/        # SummaryCards, BalanceChart, CategoryChart
│   ├── transactions/     # TransactionTable, TransactionFilters, AddTransactionModal
│   ├── insights/         # InsightsPanel
│   └── layout/           # Navbar, Sidebar
├── context/
│   └── AppContext.jsx    # Context API (transitions, filters, role, dark mode)
├── data/
│   └── mockData.js       # 26 mock transactions + category colors
├── pages/
│   ├── Dashboard.jsx
│   └── Transactions.jsx
├── utils/
│   └── helpers.js        # Currency formatting, aggregation, trends
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI framework |
| React Router v6 | Client-side routing |
| Tailwind CSS v3 | Styling |
| Recharts | Data visualizations |
| Framer Motion | Animations |
| Context API + useReducer | State management |
| localStorage | Data persistence |

---

## 📊 Mock Data

Located in `src/data/mockData.js` — 26 transactions spanning Nov 2025 to Jan 2026 across categories: Salary, Freelance, Investment, Food, Travel, Shopping, Utilities, Health, Entertainment, Education.
