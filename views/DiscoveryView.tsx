
import React, { useState } from 'react';
import { Product } from '../types';

interface DiscoveryViewProps {
  products: Product[];
}

const DiscoveryView: React.FC<DiscoveryViewProps> = ({ products }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.activeIngredients.some(i => i.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Search & Sidebar */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <span className="mr-2">🔍</span> Filters
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Search Products</label>
                <input
                  type="text"
                  placeholder="Name, symptom, ingredient..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Category</label>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                        selectedCategory === cat ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800 text-slate-400'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div className="md:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden group hover:border-indigo-500/50 transition-all">
                <div className="relative h-48 bg-slate-800">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-2 right-2">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                      product.stock < product.reorderPoint ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
                    }`}>
                      {product.stock < product.reorderPoint ? 'Low Stock' : 'In Stock'}
                    </span>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-lg">{product.name}</h4>
                    <span className="text-indigo-400 font-mono">${product.price.toFixed(2)}</span>
                  </div>
                  <p className="text-sm text-slate-400 line-clamp-2">{product.description}</p>
                  <div className="pt-2 flex flex-wrap gap-2">
                    {product.activeIngredients.map(ing => (
                      <span key={ing} className="px-2 py-0.5 bg-slate-800 border border-slate-700 rounded text-[10px] text-slate-300">
                        {ing}
                      </span>
                    ))}
                  </div>
                  <button className="w-full mt-4 py-2 bg-slate-800 hover:bg-indigo-600 text-white rounded-lg transition-colors text-sm font-medium">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscoveryView;
