import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Order, Product, User, ReturnRequest } from './types';
import { mockUsers, mockOrders } from './data';

interface AppState {
  user: User | null;
  login: (email: string, pass: string) => boolean;
  logout: () => void;

  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, size?: string, color?: string) => void;
  updateQuantity: (productId: string, size: string | undefined, color: string, qty: number) => void;
  clearCart: () => void;

  wishlist: string[]; // array of product IDs
  toggleWishlist: (productId: string) => void;

  orders: Order[];
  placeOrder: (order: Omit<Order, 'id' | 'status' | 'date'>) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  submitReturnRequest: (orderId: string, request: Omit<ReturnRequest, 'id' | 'status' | 'date'>) => void;

  firstTimeDiscountUsed: boolean;
  setFirstTimeDiscountUsed: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      login: (email, pass) => {
        const u = mockUsers.find(u => u.email === email && u.password === pass);
        if (u) {
          set({ user: u });
          return true;
        }
        return false;
      },
      logout: () => set({ user: null }),

      cart: [],
      addToCart: (item) => set((state) => {
        const existing = state.cart.find(
          c => c.product.id === item.product.id && 
               c.selectedSize === item.selectedSize && 
               c.selectedColor === item.selectedColor
        );
        if (existing) {
          return {
            cart: state.cart.map(c => 
              c === existing ? { ...c, quantity: c.quantity + item.quantity } : c
            )
          };
        }
        return { cart: [...state.cart, item] };
      }),
      removeFromCart: (productId, size, color) => set(state => ({
        cart: state.cart.filter(c => 
          !(c.product.id === productId && c.selectedSize === size && c.selectedColor === color)
        )
      })),
      updateQuantity: (productId, size, color, qty) => set(state => ({
        cart: state.cart.map(c => 
          c.product.id === productId && c.selectedSize === size && c.selectedColor === color
            ? { ...c, quantity: Math.max(1, qty) } 
            : c
        )
      })),
      clearCart: () => set({ cart: [] }),

      wishlist: [],
      toggleWishlist: (productId) => set(state => ({
        wishlist: state.wishlist.includes(productId)
          ? state.wishlist.filter(id => id !== productId)
          : [...state.wishlist, productId]
      })),

      orders: mockOrders,
      placeOrder: (orderPayload) => set(state => ({
        orders: [
          {
            ...orderPayload,
            id: Math.random().toString(36).substr(2, 9),
            status: 'Order placed',
            date: new Date().toISOString().split('T')[0]
          },
          ...state.orders
        ]
      })),
      updateOrderStatus: (orderId, status) => set(state => ({
        orders: state.orders.map(o => o.id === orderId ? { ...o, status } : o)
      })),
      submitReturnRequest: (orderId, requestPayload) => set(state => {
        const returnReq: ReturnRequest = {
          ...requestPayload,
          id: Math.random().toString(36).substring(2, 9),
          status: 'Initiated',
          date: new Date().toISOString().split('T')[0]
        };
        
        return {
          orders: state.orders.map(o => {
            if (o.id === orderId) {
              return {
                ...o,
                status: 'Return Initiated',
                returnRequests: [...(o.returnRequests || []), returnReq]
              };
            }
            return o;
          })
        };
      }),

      firstTimeDiscountUsed: false,
      setFirstTimeDiscountUsed: () => set({ firstTimeDiscountUsed: true })
    }),
    {
      name: 'stylesphere-storage',
    }
  )
);
