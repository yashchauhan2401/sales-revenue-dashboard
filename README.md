# Sales & Revenue Analysis Dashboard 📊🚀

A production-grade, high-performance Enterprise Sales & Revenue Analytics Dashboard built with modern web technologies. This application handles large datasets (25,000+ records) smoothly, rendering interactive visualization charts, key performance indicators, advanced filtering, multi-format file imports (CSV, Excel, SQLite), and seamless CSV exports.

![Dashboard Overview](https://raw.githubusercontent.com/sanja/sales-revenue-dashboard/main/docs/dashboard-preview.png)

---

## ✨ Features

- ⚡ **High-Performance Data Engine**: Client-side filtering & instant aggregation across 25,000+ sales records.
- 📈 **Interactive Analytics Suite**:
  - **KPI Summary Cards**: Revenue, Units Sold, Total Orders, Average Order Value, Total Profit, and Avg Discount.
  - **Monthly Revenue Area Chart**: Dynamic area trend visualization with custom tooltips.
  - **Monthly Volume Line Chart**: Unit quantity sales trend over time.
  - **Revenue by Category Pie Chart**: Proportional distribution across product lines.
  - **Sales by Region Bar Chart**: Geographic revenue distribution (North, South, East, West, Central).
  - **Profit Analysis by Discount Tier**: Profit margin analysis categorized by discount brackets.
- 🏆 **Leaderboards & Rankings**:
  - Top 5 Products by Revenue
  - Top 5 Categories by Profit
  - Top Enterprise Customers
- 🔍 **Advanced Multi-Filter System**:
  - Real-time instant text search (Order ID, Customer, Product name).
  - Dependent Category & Product dropdown filters.
  - Custom Date Range Picker (`YYYY-MM-DD`).
- 📁 **Universal Data Import & Export**:
  - **Import CSV**: Parse custom CSV uploads via PapaParse.
  - **Import Excel (.xlsx)**: Real-time sheet parsing using SheetJS (XLSX).
  - **Import SQLite (.db)**: In-browser SQLite engine powered by `sql.js` (WASM).
  - **Export CSV**: Instant export of active filtered data.
- 🌙 **Dark Mode & Responsive UI**: Adaptive dark/light glassmorphism interface built with Tailwind CSS.
- 📑 **Paginated & Sortable Data Table**: Multi-column sorting and clean client-side pagination.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS v4, Framer Motion
- **Data Visualization**: Recharts, Lucide React Icons
- **Data Parsing & Utilities**: PapaParse, XLSX, SQL.js (SQLite WebAssembly)
- **Backend / Database (Seed & Server)**: Node.js, Express, SQLite3

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18.x or higher
- **npm**: v9.x or higher

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/sanja/sales-revenue-dashboard.git
   cd sales-revenue-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. (Optional) Run Express backend API:
   ```bash
   node server/server.js
   ```

5. Build for production:
   ```bash
   npm run build
   ```

---

## 📁 Folder Structure

```
sales-revenue-dashboard/
├── server/
│   ├── sales.db            # Generated SQLite database (25,000 records)
│   └── server.js           # Express API server endpoint
├── src/
│   ├── assets/             # Static icons and branding assets
│   ├── components/
│   │   ├── ChartsSection.jsx   # Recharts analytics suite
│   │   ├── FiltersBar.jsx      # Search, selectors, date pickers, import/export
│   │   ├── KpiCards.jsx        # Top metric KPI cards
│   │   ├── OrdersTable.jsx     # Sortable & paginated datagrid
│   │   └── RankingsSection.jsx # Top products, categories, customers
│   ├── data/
│   │   └── initialSales.json   # Exported seed dataset (25,000 records)
│   ├── App.jsx             # Main dashboard controller & state management
│   ├── main.jsx            # React root entry point
│   └── index.css           # Tailwind CSS directives & theme rules
├── package.json
├── vite.config.js
└── README.md
```

---

## 📸 Screenshots

*(Add screenshots here)*

---

## 🔮 Future Improvements

- [ ] Add PDF summary report generation.
- [ ] Connect WebSocket server for real-time live sales streaming.
- [ ] Add predictive revenue forecasting with ML models.

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.
