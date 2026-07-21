import os

def w(path, content):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content.strip() + '\n')
    print('Created:', path)

kpi = """import React from 'react';
import { DollarSign, ShoppingBag, TrendingUp, CreditCard, Percent, Award } from 'lucide-react';

export default function KpiCards({ data }) {
  const totalOrders = data.length;
  const totalRevenue = data.reduce((acc, item) => acc + (Number(item.revenue) || 0), 0);
  const totalSales = data.reduce((acc, item) => acc + (Number(item.quantity) || 0), 0);
  const totalProfit = data.reduce((acc, item) => acc + (Number(item.profit) || 0), 0);
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const avgDiscount = totalOrders > 0 ? (data.reduce((acc, item) => acc + (Number(item.discount) || 0), 0) / totalOrders) * 100 : 0;

  const cards = [
    { title: 'Total Revenue', value: '$' + totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), icon: DollarSign, text: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { title: 'Total Sales (Units)', value: totalSales.toLocaleString(), icon: ShoppingBag, text: 'text-blue-500', bg: 'bg-blue-500/10' },
    { title: 'Total Orders', value: totalOrders.toLocaleString(), icon: CreditCard, text: 'text-violet-500', bg: 'bg-violet-500/10' },
    { title: 'Avg Order Value', value: '$' + avgOrderValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), icon: TrendingUp, text: 'text-amber-500', bg: 'bg-amber-500/10' },
    { title: 'Total Profit', value: '$' + totalProfit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), icon: Award, text: 'text-rose-500', bg: 'bg-rose-500/10' },
    { title: 'Avg Discount', value: avgDiscount.toFixed(1) + '%', icon: Percent, text: 'text-cyan-500', bg: 'bg-cyan-500/10' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 pb-6">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{card.title}</span>
              <div className={p-2 rounded-lg ${card.bg} ${card.text}}>
                <Icon size={18} />
              </div>
            </div>
            <div className="mt-3">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">{card.value}</h3>
            </div>
          </div>
        );
      })}
    </div>
  );
}
"""
w('src/components/KpiCards.jsx', kpi)
