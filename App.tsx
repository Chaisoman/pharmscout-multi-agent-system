
import React, { useState, useEffect } from 'react';
import { ViewType, Product, InventoryAlert } from './types';
import { INITIAL_PRODUCTS, INITIAL_ALERTS } from './constants';
import DiscoveryView from './views/DiscoveryView';
import InquireView from './views/InquireView';
import MonitorView from './views/MonitorView';
import SupplierView from './views/SupplierView';
import DebugView from './views/DebugView';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('inquire');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [alerts, setAlerts] = useState<InventoryAlert[]>(INITIAL_ALERTS);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const navigation = [
    { id: 'discovery', name: 'Product Discovery', icon: '🔍' },
    { id: 'inquire', name: 'Scout Inquire', icon: '⚡' },
    { id: 'monitor', name: 'Inventory Monitor', icon: '📊' },
    { id: 'suppliers', name: 'Supplier Deals', icon: '🤝' },
    { id: 'debug', name: 'System Debug', icon: '🛠️' },
  ];

  return (
    <div className={`min-h-screen flex flex-col md:flex-row ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-slate-800 bg-slate-900/50 flex flex-col">
        <div className="p-6 flex items-center space-x-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white text-xl">
            P
          </div>
          <span className="text-xl font-bold tracking-tight">PharmScout</span>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as ViewType)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                activeView === item.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'hover:bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800/50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-400 uppercase font-bold">Agents Online</span>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            </div>
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} title={`Agent ${i} Active`} className="w-8 h-8 rounded-full bg-slate-700 border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold">
                  A{i}
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold capitalize">{activeView.replace('_', ' ')}</h1>
            <p className="text-slate-400">Manage pharmaceutical inventory with multi-agent intelligence</p>
          </div>
          <div className="flex items-center space-x-4">
             <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
             >
                {isDarkMode ? '🌙' : '☀️'}
             </button>
             <div className="px-4 py-2 bg-indigo-600/10 text-indigo-400 rounded-full border border-indigo-600/20 text-sm font-medium">
               Live Data Feed
             </div>
          </div>
        </header>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {activeView === 'discovery' && <DiscoveryView products={products} />}
          {activeView === 'inquire' && <InquireView alerts={alerts} />}
          {activeView === 'monitor' && <MonitorView products={products} />}
          {activeView === 'suppliers' && <SupplierView products={products} />}
          {activeView === 'debug' && <DebugView />}
        </div>
      </main>
    </div>
  );
};

export default App;
