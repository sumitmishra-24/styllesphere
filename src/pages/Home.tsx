import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MoveRight } from 'lucide-react';
import { mockProducts } from '../data';
import { ProductCard } from '../components/ProductCard';
import { FlashSaleTimer } from '../components/FlashSaleTimer';

export function Home() {
  const recommendations = mockProducts.slice(0, 4);

  return (
    <div className="flex flex-col w-full bg-[#0a0a0a]">
      {/* Editorial Hero Section */}
      <section className="relative h-[85vh] w-full min-h-[600px] overflow-hidden flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2000" 
            alt="Fashion model" 
            className="w-full h-full object-cover mix-blend-luminosity opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent"></div>
        </div>
        <div className="relative z-10 px-4 sm:px-6 lg:px-10 mx-auto max-w-7xl w-full text-white">
          <div className="max-w-2xl">
            <span className="text-[10px] uppercase tracking-widest text-white/40 mb-4 block">New Collection</span>
            <h1 className="serif-font text-6xl md:text-8xl leading-[0.9] tracking-tight mb-8">
              Define Your <br/><span className="text-[#c5a059] italic">Signature</span> Style.
            </h1>
            <p className="text-lg md:text-xl text-white/60 max-w-md mb-10 font-light">
              Discover pieces that blend timeless elegance with modern edge. Curated for the bold.
            </p>
            <Link 
              to="/shop" 
              className="inline-flex items-center justify-center border border-white/20 px-8 py-4 text-[10px] uppercase tracking-widest hover:border-white transition-colors bg-transparent text-white"
            >
              Shop the collection
              <MoveRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Flash Sale Timer */}
      <FlashSaleTimer />

      {/* Categories Bento Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-10 mx-auto max-w-7xl w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[auto] md:h-[600px]">
          <Link to="/shop?category=Women" className="md:col-span-2 relative overflow-hidden group glass-card">
            <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1000" alt="Women" className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-60 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-8 left-8">
              <h2 className="serif-font flex items-center gap-2 text-4xl text-white">Women <ArrowRight className="h-6 w-6 opacity-0 -translate-x-4 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-[#c5a059]" /></h2>
            </div>
          </Link>
          
          <div className="grid grid-rows-2 gap-4">
            <Link to="/shop?category=Men" className="relative overflow-hidden group glass-card">
              <img src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&q=80&w=800" alt="Men" className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-60 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute bottom-6 left-6">
                <h2 className="serif-font flex items-center gap-2 text-3xl text-white">Men <ArrowRight className="h-5 w-5 opacity-0 -translate-x-4 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-[#c5a059]" /></h2>
              </div>
            </Link>
            
            <Link to="/shop?category=Accessories" className="relative overflow-hidden group glass-card">
              <img src="https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&q=80&w=800" alt="Accessories" className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-60 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute bottom-6 left-6">
                <h2 className="serif-font flex items-center gap-2 text-3xl text-white">Accessories <ArrowRight className="h-5 w-5 opacity-0 -translate-x-4 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-[#c5a059]" /></h2>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Recommended Products */}
      <section className="py-24 px-4 sm:px-6 lg:px-10 mx-auto max-w-7xl w-full">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-[#c5a059] mb-2">Based on the latest trends</p>
            <h2 className="serif-font text-5xl text-white">Recommended for you</h2>
          </div>
          <Link to="/shop" className="hidden md:flex items-center text-[10px] border-b border-[#c5a059] uppercase tracking-widest text-[#c5a059] hover:text-white hover:border-white transition-colors pb-1">
            View all <MoveRight className="ml-2 h-3 w-3" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {recommendations.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Link to="/shop" className="inline-flex items-center text-[10px] border-b border-[#c5a059] uppercase tracking-widest text-[#c5a059] hover:text-white hover:border-white transition-colors pb-1">
            View all <MoveRight className="ml-2 h-3 w-3" />
          </Link>
        </div>
      </section>
      
      {/* Brand Value Props - Clean Utility style */}
      <section className="border-t border-white/10 py-24 bg-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <h3 className="serif-font text-2xl mb-3 text-white">Premium Quality</h3>
              <p className="text-[12px] text-white/60 font-light">Crafted with precision using sustainable materials for long-lasting wear.</p>
            </div>
            <div>
              <h3 className="serif-font text-2xl mb-3 text-white">Free Shipping</h3>
              <p className="text-[12px] text-white/60 font-light">Enjoy free standard shipping on all orders over ₹2000 across India.</p>
            </div>
            <div>
              <h3 className="serif-font text-2xl mb-3 text-white">Easy Returns</h3>
              <p className="text-[12px] text-white/60 font-light">Not quite right? Return it within 14 days for a full refund.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
