
export type ViewType = 'discovery' | 'inquire' | 'monitor' | 'suppliers' | 'debug';

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  reorderPoint: number;
  activeIngredients: string[];
  manufacturer: string;
  image: string;
}

export interface InventoryAlert {
  id: string;
  type: 'low_stock' | 'market_shift' | 'new_drug' | 'regulation';
  title: string;
  message: string;
  severity: 'low' | 'medium' | 'high';
  timestamp: string;
  status: 'new' | 'investigated' | 'resolved';
}

export interface MarketTrend {
  date: string;
  competitorPrice: number;
  marketPrice: number;
  demand: number;
}

export interface Supplier {
  id: string;
  name: string;
  rating: number;
  leadTime: number; // days
  priceScore: number;
  reliability: number; // 0-1
}

export interface AgentTrace {
  id: string;
  agent: 'Orchestrator' | 'Discovery' | 'Market Scout' | 'Inventory Analyst' | 'Supplier Negotiator';
  action: string;
  input: any;
  output: any;
  timestamp: string;
}
