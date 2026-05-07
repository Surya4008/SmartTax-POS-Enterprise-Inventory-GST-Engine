export interface Product {
  id: string;
  name: string;
  price: number;
  costPrice: number;
  category: string;
  image?: string;
  description?: string;
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
  taxRate: number; // 0.05 or 0.18
  taxAmount: number;
  total: number;
}

export interface Customer {
  id: string;
  name: string;
  email?: string;
  phone?: string;
}

export interface Sale {
  id: string;
  items: CartItem[];
  subtotal: number;
  taxTotal: number;
  grandTotal: number;
  totalProfit: number;
  paymentMethod: 'Cash' | 'Card' | 'UPI';
  date: string; // ISO string
  customer?: Customer;
  createdBy: string;
}

export type UserRole = 'admin' | 'staff';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
}
