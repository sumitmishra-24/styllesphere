export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: 'Men' | 'Women' | 'Shoes' | 'Accessories';
  sizes?: string[]; // E.g., ['S', 'M', 'L', 'XL'] or ['6', '7', '8']
  colors: string[];
  rating: number;
  image: string;
  description: string;
  stock: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Fake, just for mock purposes
  isFirstTime: boolean;
  role: 'user' | 'admin';
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ReturnItem {
  productId: string;
  selectedSize?: string;
  selectedColor: string;
  quantity: number;
}

export interface ReturnRequest {
  id: string;
  orderId: string;
  items: ReturnItem[];
  reason: string;
  status: 'Initiated' | 'Approved' | 'Picked Up' | 'Refunded' | 'Rejected';
  date: string;
  refundAmount: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'Order placed' | 'Packed' | 'Shipped' | 'Out for delivery' | 'Delivered' | 'Return Initiated' | 'Returned' | 'Refunded';
  date: string;
  paymentMethod: 'COD' | 'UPI' | 'Card';
  returnRequests?: ReturnRequest[];
}
