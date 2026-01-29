export enum Tab {
  CUSTOMER = 'Customer',
  ORDER = 'Order',
  PRODUCT = 'Product',
  KNOWLEDGE = 'Knowledge',
  SEARCH = 'Search'
}

export interface Order {
  id: string;
  date: string;
  status: string;
  total: string;
  items: OrderItem[];
  shippingAddress: string;
  estimatedDelivery: string;
  trackingStep: string; // e.g., "Out for Delivery", "Delayed"
}

export interface OrderItem {
  name: string;
  sku: string;
  price: string;
  image: string;
  quantity: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  loyaltyTier: string;
  pastOrders: number;
}

export interface ProductDetails {
  sku: string;
  name: string;
  description: string;
  dimensions: string;
  weight: string;
  material: string;
  careInstructions: string;
  stockStatus: string;
}

export interface GradingResult {
  empathyScore: number;
  efficiencyScore: number;
  accuracyScore: number;
  overallScore: number;
  feedback: string;
  transcriptSummary: string;
}

export interface TranscriptItem {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}