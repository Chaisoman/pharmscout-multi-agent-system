
import React, { useState } from 'react';
import { Product, Supplier } from '../types';
import { SUPPLIERS } from '../constants';

interface SupplierViewProps {
  products: Product[];
}

const SupplierView: React.FC<SupplierViewProps> = ({ products }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(products[0]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Selector */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-bold mb-4">Select Product for Sourcing</h3>
          <div className="space-y-2">
            {products.map(p => (
              <button
                key={p.id}
                onClick={() => setSelectedProduct(p)}
                className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                  selectedProduct?.id === p.id ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-800/50 hover:bg-slate-800 text-slate-400'
                }`}
              >
                <div className="text-left">
                  <div className="font-bold text-sm">{p.name}</div>
                  <div className="text-[10px] opacity-70">Stock: {p.stock}</div>
                </div>
                {p.stock < p.reorderPoint && <span className="text-xs">⚠️</span>}
              </button>
            ))}
          </div>
        </div>

        {/* AI Negotiator Summary */}
        <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-indigo-500/20 rounded-xl p-6">
          <div className="flex items-center space-x-2 mb-4">
             <span className="text-xl">🤖</span>
             <h4 className="font-bold">Negotiator Insights</h4>
          </div>
          <p className="text-sm text-slate-300 mb-4 leading-relaxed">
            Market trends suggest a 12% price increase for {selectedProduct?.name} next month. I recommend initiating a multi-supplier RFQ now to lock in current rates.
          </p>
          <button className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-sm font-bold transition-all">
            Start Bulk Negotiation
          </button>
        </div>
      </div>

      {/* Supplier List */}
      <div className="lg:col-span-2 space-y-6">
        <h3 className="text-xl font-bold flex items-center">
           Suggested Suppliers for <span className="text-indigo-400 ml-2">{selectedProduct?.name}</span>
        </h3>
        <div className="grid gap-6">
          {SUPPLIERS.map(supplier => (
            <div key={supplier.id} className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-indigo-500/30 transition-all group">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-xl font-bold">
                    {supplier.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{supplier.name}</h4>
                    <div className="flex items-center space-x-2 text-xs text-slate-400">
                      <span className="text-amber-400">★ {supplier.rating}</span>
                      <span>•</span>
                      <span>Reliability: {Math.round(supplier.reliability * 100)}%</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:flex items-center gap-8">
                   <div className="text-center">
                      <div className="text-xs text-slate-500 uppercase font-bold">Lead Time</div>
                      <div className="font-mono text-lg">{supplier.leadTime}d</div>
                   </div>
                   <div className="text-center">
                      <div className="text-xs text-slate-500 uppercase font-bold">Price Score</div>
                      <div className="font-mono text-lg text-green-400">{supplier.priceScore}/100</div>
                   </div>
                   <button className="col-span-2 md:col-auto px-6 py-2 border border-indigo-500/50 text-indigo-400 rounded-lg font-bold group-hover:bg-indigo-600 group-hover:text-white transition-all">
                      Negotiate
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SupplierView;
