import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useAppStore } from '../store';
import { Button } from '../components/ui/button';
import { useState } from 'react';

export function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, user, placeOrder, firstTimeDiscountUsed, setFirstTimeDiscountUsed } = useAppStore();
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [discountMsg, setDiscountMsg] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI' | 'Card'>('Card');

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  
  // Calculate discount (First time user logic)
  const isEligibleForFirstTimeDiscount = user?.isFirstTime && !firstTimeDiscountUsed;
  
  const handleApplyCoupon = () => {
    if (coupon.toUpperCase() === 'FIRST10') {
      if (isEligibleForFirstTimeDiscount) {
        setDiscountAmount(subtotal * 0.10);
        setDiscountMsg('10% discount applied!');
      } else {
        setDiscountMsg('Coupon only valid for first active purchase.');
      }
    } else {
      setDiscountMsg('Invalid coupon code.');
    }
  };

  const total = Math.max(0, subtotal - discountAmount);

  const handleCheckout = () => {
    if (!user) {
      navigate('/login?redirect=/cart');
      return;
    }
    
    if (cart.length === 0) return;
    
    placeOrder({
      userId: user.id,
      items: [...cart],
      total,
      paymentMethod
    });
    
    if (coupon.toUpperCase() === 'FIRST10' && isEligibleForFirstTimeDiscount) {
      setFirstTimeDiscountUsed();
    }
    
    clearCart();
    navigate('/profile'); // To show order history
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] py-12 px-4 text-center">
        <h2 className="font-display text-4xl font-medium text-gray-900 mb-4">Your bag is empty</h2>
        <p className="text-gray-500 mb-8 max-w-md">Looks like you haven't added anything to your bag yet. Let's fix that.</p>
        <Link to="/shop">
          <Button size="lg" className="uppercase tracking-wider">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 w-full">
      <h1 className="font-display text-4xl font-medium tracking-tight text-gray-900 mb-10">Shopping Bag</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-2/3">
          <div className="border-t border-gray-200">
            {cart.map((item, idx) => (
              <div key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${idx}`} className="flex py-8 border-b border-gray-200">
                <div className="h-32 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 bg-gray-50">
                  <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                </div>
                
                <div className="ml-6 flex flex-1 flex-col justify-between">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="text-base font-medium text-gray-900"><Link to={`/product/${item.product.id}`}>{item.product.name}</Link></h3>
                      <p className="mt-1 text-sm text-gray-500">{item.product.brand}</p>
                      <p className="mt-2 text-sm text-gray-500">
                        {item.selectedColor} {item.selectedSize && `| Size ${item.selectedSize}`}
                      </p>
                    </div>
                    <p className="text-base font-semibold text-gray-900">₹{item.product.price}</p>
                  </div>
                  
                  <div className="flex items-end justify-between text-sm">
                    <div className="flex items-center border border-gray-200 rounded-md">
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                        className="p-2 hover:bg-gray-100 transition-colors"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="h-4 w-4 text-gray-500" />
                      </button>
                      <span className="px-4 font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                        className="p-2 hover:bg-gray-100 transition-colors"
                      >
                        <Plus className="h-4 w-4 text-gray-500" />
                      </button>
                    </div>
                    
                    <button 
                      type="button" 
                      onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                      className="font-medium text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1"
                    >
                      <Trash2 className="h-4 w-4" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <h2 className="font-display text-xl font-medium text-gray-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 text-sm text-gray-600 border-b border-gray-200 pb-6 mb-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-gray-900 font-medium">₹{subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₹{discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{total > 2000 ? 'Free' : '₹99.00'}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>Calculated at checkout</span>
              </div>
            </div>
            
            <div className="flex justify-between text-base font-semibold text-gray-900 mb-8">
              <span>Total</span>
              <span>₹{(total + (total > 2000 || total === 0 ? 0 : 99)).toFixed(2)}</span>
            </div>

            <div className="mb-6">
               <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-900 mb-3">Promo Code</h3>
               <div className="flex gap-2">
                 <input 
                    type="text" 
                    value={coupon} 
                    onChange={e => setCoupon(e.target.value)}
                    placeholder="E.g. FIRST10"
                    className="flex-1 rounded-md border border-gray-200 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-gray-900 uppercase"
                 />
                 <Button variant="outline" onClick={handleApplyCoupon} size="sm">Apply</Button>
               </div>
               {discountMsg && <p className="text-xs mt-2 text-gray-500">{discountMsg}</p>}
            </div>

            <div className="mb-8">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-900 mb-3">Payment Method</h3>
              <div className="space-y-2">
                {['Card', 'UPI', 'COD'].map(method => (
                  <label key={method} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                    <input 
                      type="radio" 
                      name="payment" 
                      checked={paymentMethod === method} 
                      onChange={() => setPaymentMethod(method as any)}
                      className="text-gray-900 focus:ring-gray-900 h-4 w-4"
                    />
                    {method === 'COD' ? 'Cash on Delivery' : method}
                  </label>
                ))}
              </div>
            </div>

            <Button className="w-full uppercase tracking-wider" size="lg" onClick={handleCheckout}>
              {user ? 'Checkout' : 'Log in to Checkout'}
            </Button>
            <div className="mt-4 flex justify-center">
              <Link to="/shop" className="text-sm font-medium text-gray-900 hover:text-gray-600 flex items-center gap-2">
                Continue Shopping <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
