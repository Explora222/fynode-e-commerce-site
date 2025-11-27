export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  rating: number;
  stock: number;
  isNew?: boolean;
  salePrice?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc';

export interface User {
  name: string;
  email: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered';
}