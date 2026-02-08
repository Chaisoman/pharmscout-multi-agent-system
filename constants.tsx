
import React from 'react';
import { Product, Supplier, InventoryAlert, MarketTrend } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Amoxicillin 500mg',
    description: 'Broad-spectrum antibiotic used to treat various bacterial infections.',
    category: 'Antibiotics',
    price: 12.50,
    stock: 450,
    reorderPoint: 500,
    activeIngredients: ['Amoxicillin'],
    manufacturer: 'Pfizer',
    image: 'https://picsum.photos/seed/amox/400/300'
  },
  {
    id: '2',
    name: 'Lisinopril 10mg',
    description: 'ACE inhibitor used to treat high blood pressure and heart failure.',
    category: 'Cardiovascular',
    price: 8.20,
    stock: 120,
    reorderPoint: 200,
    activeIngredients: ['Lisinopril'],
    manufacturer: 'Merck',
    image: 'https://picsum.photos/seed/lisi/400/300'
  },
  {
    id: '3',
    name: 'Metformin 850mg',
    description: 'First-line medication for the treatment of type 2 diabetes.',
    category: 'Endocrine',
    price: 5.50,
    stock: 1500,
    reorderPoint: 300,
    activeIngredients: ['Metformin Hydrochloride'],
    manufacturer: 'Sandoz',
    image: 'https://picsum.photos/seed/met/400/300'
  },
  {
    id: '4',
    name: 'Atorvastatin 20mg',
    description: 'Statin medication used to prevent cardiovascular disease and treat abnormal lipid levels.',
    category: 'Cardiovascular',
    price: 15.00,
    stock: 45,
    reorderPoint: 100,
    activeIngredients: ['Atorvastatin'],
    manufacturer: 'Viatris',
    image: 'https://picsum.photos/seed/ator/400/300'
  }
];

export const INITIAL_ALERTS: InventoryAlert[] = [
  {
    id: 'a1',
    type: 'low_stock',
    title: 'Low Stock: Atorvastatin 20mg',
    message: 'Current stock (45) is below reorder point (100). Velocity is increasing.',
    severity: 'high',
    timestamp: new Date().toISOString(),
    status: 'new'
  },
  {
    id: 'a2',
    type: 'market_shift',
    title: 'Competitor Price Drop: Lisinopril',
    message: 'CVS Pharmacy has dropped price by 15% for generics.',
    severity: 'medium',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    status: 'new'
  }
];

export const SUPPLIERS: Supplier[] = [
  { id: 's1', name: 'Global Pharma Logistics', rating: 4.8, leadTime: 3, priceScore: 85, reliability: 0.98 },
  { id: 's2', name: 'Direct Med Distribution', rating: 4.2, leadTime: 5, priceScore: 92, reliability: 0.94 },
  { id: 's3', name: 'Elite Bio-Tech', rating: 4.5, leadTime: 2, priceScore: 78, reliability: 0.99 },
];

export const MARKET_TRENDS: MarketTrend[] = Array.from({ length: 12 }).map((_, i) => ({
  date: `2024-${String(i + 1).padStart(2, '0')}`,
  competitorPrice: 10 + Math.random() * 5,
  marketPrice: 9 + Math.random() * 6,
  demand: 100 + Math.random() * 50
}));
