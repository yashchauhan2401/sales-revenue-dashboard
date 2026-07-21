import React, { useMemo } from 'react';
import { Package, Award, Users } from 'lucide-react';

export default function RankingsSection({ data }) {
  const topProducts = useMemo(() => {
    const map = {};
    data.forEach(item => {
      const prod = item.product || 'Unknown Product';
      if (!map[prod]) map[prod] = { name: prod, category: item.category, revenue: 0, units: 0 };
      map[prod].revenue += Number(item.revenue) || 0;
      map[prod].units += Number(item.quantity) || 0;
    });
    return Object.values(map).sort((a, b) => b.revenue - a.revenue).slice(0, 5);
  }, [data]);

  const topCategories = useMemo(() => {
    const map = {};
    data.forEach(item => {
      const cat = item.category || 'Unknown Category';
      if (!map[cat]) map[cat] = { name: cat, profit: 0, revenue: 0 };
      map[cat].profit += Number(item.profit) || 0;
      map[cat].revenue += Number(item.revenue) || 0;
    });
    return Object.values(map).sort((a, b) => b.profit - a.profit).slice(0, 5);
  }, [data]);

  const topCustomers = useMemo(() => {
    const map = {};
    data.forEach(item => {
      const cust = item.customer || 'Unknown Customer';
      if (!map[cust]) map[cust] = { name: cust, orders: 0, spent: 0 };
      map[cust].orders += 1;
      map[cust].spent += Number(item.revenue) || 0;
    });
    return Object.values(map).sort((a, b) => b.spent - a.spent).slice(0, 5);
  }, [data]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex items-center space-x-2 mb-4">
          <Package className="text-blue-500" size={20} />
          <h4 className="text-base font-semibold text-slate-900 dark:text-white">Top Products by Revenue</h4>
        </div>
        <div className="space-y-3">
          {topProducts.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="overflow-hidden pr-2">
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{item.name}</p>
                <span className="text-xs text-slate-500 dark:text-slate-400">{item.category} • {item.units} units</span>
              </div>
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                ${item.revenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex items-center space-x-2 mb-4">
          <Award className="text-amber-500" size={20} />
          <h4 className="text-base font-semibold text-slate-900 dark:text-white">Top Categories by Profit</h4>
        </div>
        <div className="space-y-3">
          {topCategories.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{item.name}</p>
                <span className="text-xs text-slate-500 dark:text-slate-400">Total Rev: ${item.revenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
              <span className="text-sm font-bold text-rose-600 dark:text-rose-400">
                ${item.profit.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex items-center space-x-2 mb-4">
          <Users className="text-violet-500" size={20} />
          <h4 className="text-base font-semibold text-slate-900 dark:text-white">Top Enterprise Customers</h4>
        </div>
        <div className="space-y-3">
          {topCustomers.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{item.name}</p>
                <span className="text-xs text-slate-500 dark:text-slate-400">{item.orders} Orders</span>
              </div>
              <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                ${item.spent.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
