
export type Product = {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: string;
  requiresSerial: boolean;
  image?: string;
  syncStatus: 'synced' | 'pending' | 'failed';
  reorderLevel: number;
};

export type CartItem = {
  product: Product;
  quantity: number;
  serialNumbers?: string[];
  warrantyMonths: number;
};

export type PaymentMethod = 'cash' | 'card' | 'bank' | 'credit';

export type InvoiceStatus = 'paid' | 'unpaid' | 'partial' | 'refunded' | 'quoted';

export type Invoice = {
  id: string;
  customerId?: string;
  customerName?: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod?: PaymentMethod;
  status: InvoiceStatus;
  date: string;
  isQuote: boolean;
  notes?: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  balance: number;
};
