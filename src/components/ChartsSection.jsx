import React, { useMemo } from 'react';
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts';

const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];

export default function ChartsSection({ data }) {
  const monthlyData = useMemo(() => {
    const map = {};
    data.forEach(item => {
      if (!item.order_date) return;
      const month = item.order_date.substring(0, 7);
      if (!map[month]) map[month] = { month, revenue: 0, sales: 0, profit: 0 };
      map[month].revenue += Number(item.revenue) || 0;
      map[month].sales += Number(item.quantity) || 0;
      map[month].profit += Number(item.profit) || 0;
    });
    return Object.values(map).sort((a, b) => a.month.localeCompare(b.month));
  }, [data]);

  const categoryData = useMemo(() => {
    const map = {};
    data.forEach(item => {
      const cat = item.category || 'Unassigned';
      if (!map[cat]) map[cat] = { name: cat, revenue: 0, sales: 0, profit: 0 };
      map[cat].revenue += Number(item.revenue) || 0;
      map[cat].sales += Number(item.quantity) || 0;
      map[cat].profit += Number(item.profit) || 0;
    });
    return Object.values(map).sort((a, b) => b.revenue - a.revenue);
  }, [data]);

  const regionData = useMemo(() => {
    const map = {};
    data.forEach(item => {
      const reg = item.region || 'Other';
      if (!map[reg]) map[reg] = { region: reg, revenue: 0, sales: 0 };
      map[reg].revenue += Number(item.revenue) || 0;
      map[reg].sales += Number(item.quantity) || 0;
    });
    return Object.values(map);
  }, [data]);

  const discountAnalysis = useMemo(() => {
    const brackets = {
      'No Discount (0%)': { count: 0, profit: 0, revenue: 0 },
      'Low (1-10%)': { count: 0, profit: 0, revenue: 0 },
      'Medium (11-20%)': { count: 0, profit: 0, revenue: 0 },
      'High (>20%)': { count: 0, profit: 0, revenue: 0 },
    };

    data.forEach(item => {
      const d = (Number(item.discount) || 0) * 100;
      const profit = Number(item.profit) || 0;
      const rev = Number(item.revenue) || 0;

      if (d === 0) {
        brackets['No Discount (0%)'].count++;
        brackets['No Discount (0%)'].profit += profit;
        brackets['No Discount (0%)'].revenue += rev;
      } else if (d <= 10) {
        brackets['Low (1-10%)'].count++;
        brackets['Low (1-10%)'].profit += profit;
        brackets['Low (1-10%)'].revenue += rev;
      } else if (d <= 20) {
        brackets['Medium (11-20%)'].count++;
        brackets['Medium (11-20%)'].profit += profit;
        brackets['Medium (11-20%)'].revenue += rev;
      } else {
        brackets['High (>20%)'].count++;
        brackets['High (>20%)'].profit += profit;
        brackets['High (>20%)'].revenue += rev;
      }
    });

    return Object.keys(brackets).map(range => ({
      range,
      profit: parseFloat(brackets[range].profit.toFixed(2)),
      revenue: parseFloat(brackets[range].revenue.toFixed(2)),
      orders: brackets[range].count
    }));
  }, [data]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
          <h4 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Monthly Revenue Trend ($)</h4>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} tickFormatter={val => `$${(val/1000).toFixed(0)}k`} />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']} />
                <Area type="monotone" dataKey="revenue" stroke="#0ea5e9" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
          <h4 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Monthly Sales Quantity Trend (Units)</h4>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip formatter={(value) => [`${value.toLocaleString()} units`, 'Sales Volume']} />
                <Line type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
          <h4 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Revenue by Category</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} dataKey="revenue" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(val) => `$${val.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
          <h4 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Sales by Region</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="region" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} tickFormatter={val => `$${(val/1000).toFixed(0)}k`} />
                <Tooltip formatter={(val) => `$${val.toLocaleString()}`} />
                <Bar dataKey="revenue" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
          <h4 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Profit Analysis by Discount Tier</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={discountAnalysis}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="range" stroke="#64748b" fontSize={10} />
                <YAxis stroke="#64748b" fontSize={12} tickFormatter={val => `$${(val/1000).toFixed(0)}k`} />
                <Tooltip formatter={(val) => `$${val.toLocaleString()}`} />
                <Bar dataKey="profit" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
