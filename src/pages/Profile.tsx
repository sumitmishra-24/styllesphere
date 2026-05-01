import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAppStore } from '../store';
import { ProductCard } from '../components/ProductCard';
import { mockProducts } from '../data';
import { Button } from '../components/ui/button';
import { Package, Heart, User as UserIcon, RefreshCcw, X } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Order, ReturnItem } from '../types';

export function Profile() {
  const { user, orders, wishlist, logout, submitReturnRequest } = useAppStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'orders';
  const [activeTab, setActiveTab] = useState(initialTab);

  const [returnOrderId, setReturnOrderId] = useState<string | null>(null);
  const [returnReason, setReturnReason] = useState<string>('');
  const [selectedReturnItems, setSelectedReturnItems] = useState<ReturnItem[]>([]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const userOrders = orders.filter(o => o.userId === user.id);
  const wishlistedProducts = mockProducts.filter(p => wishlist.includes(p.id));

  const handleOpenReturnModal = (order: Order) => {
    setReturnOrderId(order.id);
    setSelectedReturnItems([]);
    setReturnReason('');
  };

  const handleToggleReturnItem = (item: ReturnItem, maxQty: number) => {
    const existing = selectedReturnItems.find(i => 
      i.productId === item.productId && i.selectedColor === item.selectedColor && i.selectedSize === item.selectedSize
    );
    if (existing) {
      setSelectedReturnItems(selectedReturnItems.filter(i => i !== existing));
    } else {
      setSelectedReturnItems([...selectedReturnItems, { ...item, quantity: maxQty }]);
    }
  };

  const handleSubmitReturn = () => {
    if (returnOrderId && selectedReturnItems.length > 0 && returnReason) {
      const order = userOrders.find(o => o.id === returnOrderId);
      if (!order) return;
      
      // Calculate refund amount
      let refundAmount = 0;
      selectedReturnItems.forEach(ri => {
        const product = mockProducts.find(p => p.id === ri.productId);
        if (product) refundAmount += product.price * ri.quantity;
      });

      submitReturnRequest(returnOrderId, {
        orderId: returnOrderId,
        items: selectedReturnItems,
        reason: returnReason,
        refundAmount
      });
      setReturnOrderId(null);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 w-full flex flex-col md:flex-row gap-12 bg-[#0a0a0a] min-h-screen text-white">
      {/* Sidebar */}
      <aside className="w-full md:w-64 shrink-0">
        <div className="mb-8">
          <h1 className="serif-font text-3xl text-white mb-1">My Account</h1>
          <p className="text-[12px] text-white/40">Welcome back, {user.name.split(' ')[0]}</p>
        </div>
        
        <nav className="space-y-2">
          <button 
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-[10px] uppercase tracking-widest transition-colors ${activeTab === 'orders' ? 'bg-white/10 text-[#c5a059]' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
          >
            <Package className="h-4 w-4" /> Order History
          </button>
          <button 
            onClick={() => setActiveTab('wishlist')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-[10px] uppercase tracking-widest transition-colors ${activeTab === 'wishlist' ? 'bg-white/10 text-[#c5a059]' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
          >
            <Heart className="h-4 w-4" /> Wishlist ({wishlist.length})
          </button>
          <button 
            onClick={() => setActiveTab('details')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-[10px] uppercase tracking-widest transition-colors ${activeTab === 'details' ? 'bg-white/10 text-[#c5a059]' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
          >
            <UserIcon className="h-4 w-4" /> Account Details
          </button>
        </nav>
        
        <div className="mt-12 pt-8 border-t border-white/10">
          <button className="w-full text-left px-4 py-3 text-[10px] uppercase tracking-widest text-[#c5a059] hover:text-[#e5ca95] transition-colors" onClick={logout}>
            Log Out
          </button>
        </div>
      </aside>

      {/* Content */}
      <div className="flex-1">
        {activeTab === 'orders' && (
          <div className="animate-in fade-in">
            <h2 className="serif-font text-3xl text-white mb-6">Order History</h2>
            {userOrders.length === 0 ? (
              <p className="text-[12px] text-white/40">You haven't placed any orders yet.</p>
            ) : (
              <div className="space-y-8">
                {userOrders.map(order => (
                  <div key={order.id} className="border border-white/10 bg-white/5">
                    <div className="px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-[9px] text-[#c5a059] uppercase tracking-widest mb-1">Order Placed</p>
                        <p className="text-[12px] text-white serif-font italic">{order.date}</p>
                      </div>
                      <div>
                        <p className="text-[9px] text-[#c5a059] uppercase tracking-widest mb-1">Total</p>
                        <p className="text-[12px] text-white serif-font italic">₹{order.total}</p>
                      </div>
                      <div>
                        <p className="text-[9px] text-[#c5a059] uppercase tracking-widest mb-1">Order #</p>
                        <p className="text-[12px] text-white serif-font italic">{order.id}</p>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-6">
                        <span className={`px-3 py-1 text-[9px] uppercase tracking-widest ${
                          order.status === 'Delivered' ? 'bg-green-500/20 text-green-400' : 
                          order.status === 'Returned' ? 'bg-red-500/20 text-red-500' : 
                          order.status === 'Return Initiated' ? 'bg-yellow-500/20 text-yellow-500' :
                          'bg-white/10 text-white'
                        }`}>
                          {order.status}
                        </span>
                        
                        {(order.status === 'Delivered' || order.status === 'Shipped') && (
                          <button onClick={() => handleOpenReturnModal(order)} className="flex items-center gap-2 px-4 py-2 border border-white/20 text-[10px] uppercase tracking-widest text-[#c5a059] hover:border-[#c5a059] transition-colors">
                             <RefreshCcw className="h-3 w-3" /> Request Return
                          </button>
                        )}
                      </div>
                      
                      <div className="divide-y divide-white/5">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex py-4">
                            <img src={item.product.image} alt={item.product.name} className="h-24 w-20 object-cover mix-blend-luminosity opacity-80 border border-white/10" />
                            <div className="ml-6 flex-1">
                              <h4 className="serif-font text-lg text-white">{item.product.name}</h4>
                              <p className="text-[10px] uppercase tracking-widest text-[#c5a059] mt-1">{item.product.brand}</p>
                              <p className="text-[11px] text-white/40 mt-2">
                                Qty: {item.quantity} | Color: {item.selectedColor} {item.selectedSize && `| Size: ${item.selectedSize}`}
                              </p>
                            </div>
                            <div className="font-medium text-lg text-white serif-font">
                              ₹{item.product.price}
                            </div>
                          </div>
                        ))}
                      </div>

                      {order.returnRequests && order.returnRequests.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-white/5">
                          <h4 className="text-[10px] uppercase tracking-widest text-[#c5a059] mb-3">Return Requests</h4>
                          {order.returnRequests.map((req, idx) => (
                            <div key={idx} className="p-3 bg-black/20 border border-white/10 mb-2">
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-[11px] text-white/60">ID: {req.id}</span>
                                <span className={`px-2 py-0.5 text-[9px] uppercase tracking-widest ${
                                  req.status === 'Refunded' ? 'bg-green-500/20 text-green-400' :
                                  req.status === 'Rejected' ? 'bg-red-500/20 text-red-500' :
                                  'bg-yellow-500/20 text-yellow-500'
                                }`}>{req.status}</span>
                              </div>
                              <p className="text-[11px] text-white/80">Reason: <span className="italic">{req.reason}</span></p>
                              <p className="text-[11px] text-white/80">Refund Amount: ₹{req.refundAmount}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Wishlist Tab */}
        {activeTab === 'wishlist' && (
          <div className="animate-in fade-in">
            <h2 className="serif-font text-3xl text-white mb-6">Your Wishlist</h2>
            {wishlistedProducts.length === 0 ? (
              <p className="text-[12px] text-white/40">Your wishlist is empty.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 h-full">
                {wishlistedProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Details Tab */}
        {activeTab === 'details' && (
          <div className="animate-in fade-in max-w-xl">
            <h2 className="serif-font text-3xl text-white mb-6">Account Details</h2>
            <div className="space-y-8 glass-card p-8">
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#c5a059] mb-2">Full Name</label>
                <div className="pb-2 border-b border-white/20 text-[14px] text-white font-light">{user.name}</div>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#c5a059] mb-2">Email Address</label>
                <div className="pb-2 border-b border-white/20 text-[14px] text-white font-light">{user.email}</div>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#c5a059] mb-2">Role</label>
                <span className="px-3 py-1 bg-white/10 text-white text-[9px] uppercase tracking-widest border border-white/20">
                  {user.role}
                </span>
              </div>
              <div className="pt-6 border-t border-white/10">
                 <h3 className="serif-font text-xl text-white mb-6">Saved Addresses</h3>
                 <div className="p-6 border border-white/10 bg-black/20 relative">
                    <div className="absolute top-6 right-6">
                      <button className="text-[10px] uppercase tracking-widest text-[#c5a059] border-b border-[#c5a059] pb-0.5 hover:text-white hover:border-white transition-colors">Edit</button>
                    </div>
                    <span className="inline-block text-[9px] uppercase tracking-widest text-white/40 bg-white/10 px-2 py-1 mb-4">Default</span>
                    <p className="text-[14px] text-white font-light mb-1">{user.name}</p>
                    <p className="text-[12px] text-white/60 mb-1">MG Road, Bangalore, India</p>
                    <p className="text-[12px] text-white/60">+91 91234 56789</p>
                 </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Return Modal */}
      {returnOrderId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg glass-card border-x-0 border-y border-white/20 p-8 shadow-2xl relative bg-[#0a0a0a]">
            <button 
              onClick={() => setReturnOrderId(null)}
              className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="serif-font text-2xl text-white mb-2">Initiate Return</h3>
            <p className="text-[11px] text-white/60 mb-6 font-light">Select items to return and provide a reason.</p>
            
            <div className="space-y-4 mb-8 max-h-[40vh] border border-white/10 overflow-y-auto p-4 bg-black/40">
              {userOrders.find(o => o.id === returnOrderId)?.items.map((item, idx) => {
                const ri: ReturnItem = {
                  productId: item.product.id,
                  selectedSize: item.selectedSize,
                  selectedColor: item.selectedColor,
                  quantity: item.quantity
                };
                const isSelected = selectedReturnItems.some(i => i.productId === ri.productId && i.selectedColor === ri.selectedColor && i.selectedSize === ri.selectedSize);
                
                return (
                  <div key={idx} className="flex gap-4 border-b border-white/5 pb-4 last:border-0 last:pb-0">
                    <input 
                      type="checkbox" 
                      checked={isSelected}
                      onChange={() => handleToggleReturnItem(ri, item.quantity)}
                      className="mt-2 rounded-none border-white/20 bg-transparent text-[#c5a059] focus:ring-1 focus:ring-[#c5a059] focus:ring-offset-0 focus:ring-offset-transparent"
                    />
                    <img src={item.product.image} className="w-16 h-20 object-cover mix-blend-luminosity border border-white/10" alt={item.product.name} />
                    <div>
                      <p className="serif-font text-white">{item.product.name}</p>
                      <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1">Qty: {item.quantity}</p>
                      <p className="text-[12px] text-[#c5a059] mt-2">₹{item.product.price}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mb-8">
              <label className="block text-[10px] uppercase tracking-widest text-[#c5a059] mb-3">Reason for return</label>
              <select 
                value={returnReason} 
                onChange={e => setReturnReason(e.target.value)}
                className="w-full px-4 py-3 bg-transparent border border-white/20 text-[12px] text-white focus:outline-none focus:border-[#c5a059] appearance-none"
              >
                <option value="" className="bg-[#0a0a0a]">Select a reason</option>
                <option value="Size mismatch" className="bg-[#0a0a0a]">Size mismatch</option>
                <option value="Defective product" className="bg-[#0a0a0a]">Defective product</option>
                <option value="Not as described" className="bg-[#0a0a0a]">Not as described</option>
                <option value="Changed mind" className="bg-[#0a0a0a]">Changed mind</option>
              </select>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={handleSubmitReturn}
                disabled={selectedReturnItems.length === 0 || !returnReason}
                className="flex-1 border bg-[#c5a059] border-[#c5a059] text-[#0a0a0a] hover:bg-transparent hover:text-[#c5a059] transition-all py-3 text-[10px] uppercase tracking-widest font-bold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
