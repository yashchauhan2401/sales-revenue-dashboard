import React, { useState } from 'react';
import { ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';

export default function OrdersTable({ data }) {
  const [sortField, setSortField] = useState('order_date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 15;

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const sortedData = [...data].sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];

    if (typeof valA === 'number' && typeof valB === 'number') {
      return sortOrder === 'asc' ? valA - valB : valB - valA;
    }
    valA = String(valA || '').toLowerCase();
    valB = String(valB || '').toLowerCase();
    if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sortedData.length / pageSize) || 1;
  const paginatedData = sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <h4 className="text-base font-semibold text-slate-900 dark:text-white">Recent Sales Orders</h4>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Showing {paginatedData.length} of {data.length.toLocaleString()} orders
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
          <thead className="bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-500 uppercase tracking-wider">
            <tr>
              <th onClick={() => handleSort('order_id')} className="py-3 px-4 cursor-pointer hover:text-slate-900 dark:hover:text-white">
                <div className="flex items-center space-x-1"><span>Order ID</span><ArrowUpDown size={12}/></div>
              </th>
              <th onClick={() => handleSort('order_date')} className="py-3 px-4 cursor-pointer hover:text-slate-900 dark:hover:text-white">
                <div className="flex items-center space-x-1"><span>Date</span><ArrowUpDown size={12}/></div>
              </th>
              <th onClick={() => handleSort('customer')} className="py-3 px-4 cursor-pointer hover:text-slate-900 dark:hover:text-white">
                <div className="flex items-center space-x-1"><span>Customer</span><ArrowUpDown size={12}/></div>
              </th>
              <th onClick={() => handleSort('product')} className="py-3 px-4 cursor-pointer hover:text-slate-900 dark:hover:text-white">
                <div className="flex items-center space-x-1"><span>Product</span><ArrowUpDown size={12}/></div>
              </th>
              <th onClick={() => handleSort('category')} className="py-3 px-4 cursor-pointer hover:text-slate-900 dark:hover:text-white">
                <div className="flex items-center space-x-1"><span>Category</span><ArrowUpDown size={12}/></div>
              </th>
              <th onClick={() => handleSort('quantity')} className="py-3 px-4 cursor-pointer hover:text-slate-900 dark:hover:text-white text-right">
                <div className="flex items-center justify-end space-x-1"><span>Qty</span><ArrowUpDown size={12}/></div>
              </th>
              <th onClick={() => handleSort('revenue')} className="py-3 px-4 cursor-pointer hover:text-slate-900 dark:hover:text-white text-right">
                <div className="flex items-center justify-end space-x-1"><span>Revenue</span><ArrowUpDown size={12}/></div>
              </th>
              <th onClick={() => handleSort('profit')} className="py-3 px-4 cursor-pointer hover:text-slate-900 dark:hover:text-white text-right">
                <div className="flex items-center justify-end space-x-1"><span>Profit</span><ArrowUpDown size={12}/></div>
              </th>
              <th className="py-3 px-4">Region</th>
              <th className="py-3 px-4">Payment</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {paginatedData.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                <td className="py-3 px-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">{row.order_id}</td>
                <td className="py-3 px-4 whitespace-nowrap">{row.order_date}</td>
                <td className="py-3 px-4 font-medium text-slate-900 dark:text-slate-100">{row.customer}</td>
                <td className="py-3 px-4">{row.product}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 text-xs rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {row.category}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">{row.quantity}</td>
                <td className="py-3 px-4 text-right font-semibold text-emerald-600 dark:text-emerald-400">
                  ${Number(row.revenue).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td className="py-3 px-4 text-right font-medium text-slate-900 dark:text-slate-100">
                  ${Number(row.profit).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td className="py-3 px-4">{row.region}</td>
                <td className="py-3 px-4">
                  <span className="text-xs text-slate-500 dark:text-slate-400">{row.payment_method}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Page {currentPage} of {totalPages}
        </span>
        <div className="flex items-center space-x-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
