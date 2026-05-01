import { Order, Product, Review, User } from './types';

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Arjun Mehta',
    email: 'arjun@example.com',
    password: '123456',
    isFirstTime: false,
    role: 'user',
  },
  {
    id: 'u2',
    name: 'Priya Sharma',
    email: 'priya@example.com',
    password: '123456',
    isFirstTime: true,
    role: 'user',
  },
  {
    id: 'admin1',
    name: 'Admin User',
    email: 'admin@stylesphere.com',
    password: 'admin',
    isFirstTime: false,
    role: 'admin',
  }
];

export const mockProducts: Product[] = [
  {
    id: 'p1',
    name: 'Slim Fit Cotton T-Shirt',
    brand: 'UrbanEdge',
    price: 799,
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Navy'],
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
    description: 'A comfortable, breathable cotton t-shirt perfect for everyday wear.',
    stock: 50,
  },
  {
    id: 'p2',
    name: 'Men’s Denim Jacket',
    brand: 'BlueWear',
    price: 2499,
    category: 'Men',
    sizes: ['M', 'L', 'XL'],
    colors: ['Blue', 'Black'],
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?auto=format&fit=crop&q=80&w=800',
    description: 'Classic denim jacket with a modern fit. Durable and stylish.',
    stock: 20,
  },
  {
    id: 'p3',
    name: 'Running Sneakers',
    brand: 'FastTrack',
    price: 1999,
    category: 'Shoes',
    sizes: ['7', '8', '9', '10'],
    colors: ['White', 'Black/Red'],
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
    description: 'Lightweight running shoes built for speed and comfort.',
    stock: 35,
  },
  {
    id: 'p4',
    name: 'Casual Loafers',
    brand: 'StepStyle',
    price: 1499,
    category: 'Shoes',
    sizes: ['6', '7', '8', '9'],
    colors: ['Brown', 'Tan'],
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1614252339460-e1f13b6928e5?auto=format&fit=crop&q=80&w=800',
    description: 'Elegant slip-on loafers for a smart casual look.',
    stock: 15,
  },
  {
    id: 'p5',
    name: 'Leather Wallet',
    brand: 'UrbanCarry',
    price: 699,
    category: 'Accessories',
    colors: ['Brown', 'Black'],
    rating: 4.1,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=800',
    description: 'Genuine leather minimalist wallet with RFID protection.',
    stock: 100,
  },
  {
    id: 'p6',
    name: 'Summer Flora Dress',
    brand: 'ChicStyle',
    price: 1899,
    category: 'Women',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Yellow', 'Pink'],
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=800',
    description: 'Breezy and bright, perfect for warm weekend getaways.',
    stock: 25,
  }
];

export const mockReviews: Review[] = [
  {
    id: 'r1',
    productId: 'p1',
    userId: 'u1',
    userName: 'Arjun Mehta',
    rating: 5,
    comment: 'Amazing quality and fast delivery!',
    date: '2023-10-15',
  },
  {
    id: 'r2',
    productId: 'p3',
    userId: 'u2',
    userName: 'Priya Sharma',
    rating: 4,
    comment: 'Shoes are comfortable but size runs slightly small.',
    date: '2023-10-18',
  },
  {
    id: 'r3',
    productId: 'p2',
    userId: 'u3',
    userName: 'Rahul Verma',
    rating: 5,
    comment: 'Loved the collection. Will order again!',
    date: '2023-10-20',
  }
];

export const mockOrders: Order[] = [
  {
    id: '101',
    userId: 'u1',
    items: [
      {
        product: mockProducts[2], // Running Sneakers
        quantity: 1,
        selectedSize: '8',
        selectedColor: 'White'
      }
    ],
    total: 1999,
    status: 'Delivered',
    date: '2023-10-10',
    paymentMethod: 'Card'
  },
  {
    id: '102',
    userId: 'u2',
    items: [
      {
        product: mockProducts[1], // Denim Jacket
        quantity: 1,
        selectedSize: 'M',
        selectedColor: 'Blue'
      }
    ],
    total: 2499,
    status: 'Shipped',
    date: '2023-10-22',
    paymentMethod: 'UPI'
  }
];
