# Overtime Dashboard

A Vite + React dashboard for monitoring overtime metrics, built with [Recharts](https://recharts.org/).

## Features

- **KPI Cards** – Total OT Hours, OT Cost Impact, OT Percentage with trend indicators
- **OT By Cost Center** – Bar chart comparing hours across departments
- **OT by Day/Shift** – Color-coded heatmap (green/yellow/red) showing OT intensity
- **OT Reason Codes** – Horizontal bar chart broken down by reason
- **Top 10 OT Earners** – Sortable employee table with current vs prior period hours
- **Header filters** – Location, building, date range, and quick filter dropdown

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later

### Install & Run

```bash
cd overtime-dashboard
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
overtime-dashboard/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── data/
    │   └── mockData.js          # All mock data (KPIs, chart data, table rows)
    └── components/
        ├── Header.jsx / .css    # Top filter bar
        ├── KpiCard.jsx / .css   # Summary metric cards
        ├── OtByCostCenter.jsx / .css   # Bar chart
        ├── OtByDayShift.jsx / .css     # Heatmap grid
        ├── OtReasonCodes.jsx / .css    # Horizontal bar chart
        └── TopOtEarners.jsx / .css     # Sortable table
```

## Swapping in Real Data

Replace the exports in `src/data/mockData.js` with API calls or props passed down through `App.jsx`. Each component receives its data from `mockData.js` directly — update those imports to use your data layer.
