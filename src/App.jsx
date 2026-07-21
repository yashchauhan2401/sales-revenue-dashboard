import React, { useState, useEffect, useMemo } from 'react';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import initSqlJs from 'sql.js';
import { Sun, Moon, LayoutDashboard, RefreshCw, Layers } from 'lucide-react';

import initialData from './data/initialSales.json';
import KpiCards from './components/KpiCards';
import ChartsSection from './components/ChartsSection';
import RankingsSection from './components/RankingsSection';
import FiltersBar from './components/FiltersBar';
import OrdersTable from './components/OrdersTable';

export default function App() {
  const [salesData, setSalesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  // Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState('All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Initial load
  useEffect(() => {
    // Load initial 25,000 dataset
    setSalesData(initialData || []);
    setLoading(false);
  }, []);

  // Sync dark mode class on html node
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Extract unique categories & products for dropdowns
  const categories = useMemo(() => {
    const set = new Set(salesData.map(item => item.category).filter(Boolean));
    return Array.from(set).sort();
  }, [salesData]);

  const products = useMemo(() => {
    let filtered = salesData;
    if (selectedCategory !== 'All') {
      filtered = salesData.filter(item => item.category === selectedCategory);
    }
    const set = new Set(filtered.map(item => item.product).filter(Boolean));
    return Array.from(set).sort();
  }, [salesData, selectedCategory]);

  // Filtered dataset calculation
  const filteredData = useMemo(() => {
    return salesData.filter(item => {
      // Search term (Order ID, Customer, Product)
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        const matchId = (item.order_id || '').toLowerCase().includes(term);
        const matchCust = (item.customer || '').toLowerCase().includes(term);
        const matchProd = (item.product || '').toLowerCase().includes(term);
        if (!matchId && !matchCust && !matchProd) return false;
      }

      // Category filter
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }

      // Product filter
      if (selectedProduct !== 'All' && item.product !== selectedProduct) {
        return false;
      }

      // Date range filter
      if (startDate && item.order_date < startDate) return false;
      if (endDate && item.order_date > endDate) return false;

      return true;
    });
  }, [salesData, searchTerm, selectedCategory, selectedProduct, startDate, endDate]);

  // Reset filters
  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedProduct('All');
    setStartDate('');
    setEndDate('');
  };

  // CSV Export
  const handleExportCSV = () => {
    const csv = Papa.unparse(filteredData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `sales_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // CSV Import
  const handleImportCSV = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const parsed = results.data.map((row, i) => ({
          id: i + 1,
          order_id: row['Order ID'] || row.order_id || `ORD-IMP-${i}`,
          order_date: row['Order Date'] || row.order_date || new Date().toISOString().split('T')[0],
          customer: row['Customer'] || row.customer || 'Unknown',
          product: row['Product'] || row.product || 'Custom Item',
          category: row['Category'] || row.category || 'General',
          quantity: Number(row['Quantity'] || row.quantity || 1),
          unit_price: Number(row['Unit Price'] || row.unit_price || 0),
          revenue: Number(row['Revenue'] || row.revenue || 0),
          profit: Number(row['Profit'] || row.profit || 0),
          discount: Number(row['Discount'] || row.discount || 0),
          state: row['State'] || row.state || 'N/A',
          city: row['City'] || row.city || 'N/A',
          region: row['Region'] || row.region || 'N/A',
          payment_method: row['Payment Method'] || row.payment_method || 'Other'
        }));
        setSalesData(parsed);
        setLoading(false);
      }
    });
  };

  // Excel Import
  const handleImportExcel = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    const reader = new FileReader();
    reader.onload = (evt) => {
      const bstr = evt.target.result;
      const wb = XLSX.read(bstr, { type: 'binary' });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      const data = XLSX.utils.sheet_to_json(ws);

      const parsed = data.map((row, i) => ({
        id: i + 1,
        order_id: row['Order ID'] || row.order_id || `ORD-EXC-${i}`,
        order_date: row['Order Date'] || row.order_date || new Date().toISOString().split('T')[0],
        customer: row['Customer'] || row.customer || 'Unknown',
        product: row['Product'] || row.product || 'Custom Item',
        category: row['Category'] || row.category || 'General',
        quantity: Number(row['Quantity'] || row.quantity || 1),
        unit_price: Number(row['Unit Price'] || row.unit_price || 0),
        revenue: Number(row['Revenue'] || row.revenue || 0),
        profit: Number(row['Profit'] || row.profit || 0),
        discount: Number(row['Discount'] || row.discount || 0),
        state: row['State'] || row.state || 'N/A',
        city: row['City'] || row.city || 'N/A',
        region: row['Region'] || row.region || 'N/A',
        payment_method: row['Payment Method'] || row.payment_method || 'Other'
      }));

      setSalesData(parsed);
      setLoading(false);
    };
    reader.readAsBinaryString(file);
  };

  // SQLite Import
  const handleImportSQLite = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    try {
      const SQL = await initSqlJs({
        locateFile: file => `https://sql.js.org/dist/${file}`
      });
      const reader = new FileReader();
      reader.onload = () => {
        const Uints = new Uint8Array(reader.result);
        const db = new SQL.Database(Uints);
        const res = db.exec("SELECT * FROM sales");
        if (res.length > 0) {
          const columns = res[0].columns;
          const values = res[0].values;
          const parsed = values.map(row => {
            const obj = {};
            columns.forEach((col, idx) => {
              obj[col] = row[idx];
            });
            return obj;
          });
          setSalesData(parsed);
        }
        setLoading(false);
      };
      reader.readAsArrayBuffer(file);
    } catch (err) {
      console.error("Failed to load SQLite DB:", err);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-gradient-to-tr from-sky-500 to-indigo-600 rounded-xl text-white shadow-md shadow-sky-500/20">
              <LayoutDashboard size={22} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Sales & Revenue Analytics</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Production Enterprise Intelligence Dashboard</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* Quick Stats Pill */}
            <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium text-slate-600 dark:text-slate-300">
              <Layers size={14} className="text-sky-500" />
              <span>{filteredData.length.toLocaleString()} Records Active</span>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
              title="Toggle Theme"
            >
              {darkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-slate-600" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* Global Control & Filters Bar */}
        <FiltersBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedProduct={selectedProduct}
          setSelectedProduct={setSelectedProduct}
          startDate={startDate}
          setStartDate={setStartDate}
          endDate={endDate}
          setEndDate={setEndDate}
          categories={categories}
          products={products}
          onResetFilters={handleResetFilters}
          onExportCSV={handleExportCSV}
          onImportCSV={handleImportCSV}
          onImportExcel={handleImportExcel}
          onImportSQLite={handleImportSQLite}
        />

        {/* Loading Overlay or State */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <RefreshCw className="animate-spin text-sky-500" size={36} />
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Processing Analytics Data...</p>
          </div>
        ) : (
          <>
            {/* KPI Cards */}
            <KpiCards data={filteredData} />

            {/* Recharts Analytics Suite */}
            <ChartsSection data={filteredData} />

            {/* Top Rankings (Products, Categories, Customers) */}
            <RankingsSection data={filteredData} />

            {/* Datagrid & Table Section */}
            <OrdersTable data={filteredData} />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-8 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400">
        Sales & Revenue Analysis Dashboard • Built with React, Vite, TailwindCSS & Recharts
      </footer>
    </div>
  );
}
