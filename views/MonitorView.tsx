
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { Product } from '../types';
import { MARKET_TRENDS } from '../constants';

interface MonitorViewProps {
  products: Product[];
}

const MonitorView: React.FC<MonitorViewProps> = ({ products }) => {
  return (
    <div className="space-y-8">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Inventory Value', value: '$428,500', change: '+2.4%', color: 'text-green-400' },
          { label: 'Out of Stock Items', value: '12', change: '-3', color: 'text-red-400' },
          { label: 'Avg Turnover Rate', value: '4.5x', change: '+0.2', color: 'text-indigo-400' },
          { label: 'Pending Orders', value: '34', change: '8 high priority', color: 'text-amber-400' },
        ].map((stat, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">{stat.label}</span>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-2xl font-bold">{stat.value}</span>
              <span className={`text-xs font-medium ${stat.color}`}>{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Market Trends Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold">Market Demand vs Competition</h3>
            <select className="bg-slate-800 text-xs border border-slate-700 rounded p-1">
              <option>Last 12 Months</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MARKET_TRENDS}>
                <defs>
                  <linearGradient id="colorDemand" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="date" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="demand" stroke="#6366f1" fillOpacity={1} fill="url(#colorDemand)" />
                <Area type="monotone" dataKey="competitorPrice" stroke="#ec4899" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stock Velocity Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-bold mb-6">Product Performance (Stock vs Reorder)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={products}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                />
                <Legend />
                <Bar dataKey="stock" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="reorderPoint" fill="#334155" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <h3 className="text-lg font-bold">Inventory Audit Log</h3>
          <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-sm font-medium rounded-lg">Export CSV</button>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-800/50 text-slate-400 text-xs font-bold uppercase tracking-wider">
              <th className="px-6 py-4">Drug Name</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Stock Status</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-medium">{product.name}</td>
                <td className="px-6 py-4 text-slate-400">{product.category}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${product.stock < product.reorderPoint ? 'bg-red-500' : 'bg-green-500'}`} />
                    <span>{product.stock} units</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-indigo-400 font-mono">${product.price.toFixed(2)}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-xs font-bold text-indigo-400 hover:underline">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MonitorView;
