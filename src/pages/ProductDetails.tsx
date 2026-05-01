import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Ruler, Sparkles, ChevronRight } from 'lucide-react';
import { mockProducts } from '../data';
import { useAppStore } from '../store';
import { cn } from '../lib/utils';
import { ProductCard } from '../components/ProductCard';

export function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = mockProducts.find(p => p.id === id);
  const { addToCart, wishlist, toggleWishlist } = useAppStore();

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [showVirtualTryOn, setShowVirtualTryOn] = useState(false);
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [recommendedSize, setRecommendedSize] = useState('');

  useEffect(() => {
    if (product) {
      if (product.sizes?.length) setSelectedSize(product.sizes[0]);
      if (product.colors?.length) setSelectedColor(product.colors[0]);
      window.scrollTo(0, 0);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="serif-font text-2xl text-white">Product not found</h2>
        <button className="mt-6 px-6 py-2 border border-[#c5a059] text-[10px] uppercase tracking-widest text-[#c5a059] hover:bg-[#c5a059] hover:text-[#0a0a0a] transition-colors" onClick={() => navigate('/shop')}>Back to Shop</button>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.sizes?.length && !selectedSize) {
      alert("Please select a size");
      return;
    }
    addToCart({
      product,
      quantity: 1,
      selectedSize,
      selectedColor
    });
    // Optional: show a toast or slide out cart
  };

  const handleSuggestSize = () => {
    if (!product.sizes || product.sizes.length === 0) return;
    
    if (!height || !weight) {
      setRecommendedSize('Please refer to the standard size chart below.');
      return;
    }

    const h = parseInt(height);
    const w = parseInt(weight);
    
    // Very basic fake logic
    let rec = 'M';
    if (h > 180 && w > 80) rec = 'XL';
    else if (h > 175 && w > 75) rec = 'L';
    else if (h < 165 && w < 60) rec = 'S';
    
    // Adjust logic based on brand and category (simple emulation)
    if (product.brand === 'FastTrack') {
      if (rec === 'S') rec = 'M';
      else if (rec === 'M') rec = 'L';
      else if (rec === 'L') rec = 'XL';
    }
    
    if (product.category === 'Shoes') {
       if (h > 180) rec = '10';
       else if (h > 170) rec = '9';
       else rec = '8';
    }

    if (product.sizes.includes(rec)) {
      setRecommendedSize(rec);
      setSelectedSize(rec);
    } else {
      setRecommendedSize(`Try ${product.sizes[Math.floor(product.sizes.length / 2)] || 'M'}, or refer to our detailed size chart.`);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 w-full">
      {/* Breadcrumbs */}
      <nav className="flex text-[10px] uppercase tracking-widest text-[#c5a059] mb-12" aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-1 md:space-x-3">
          <li className="inline-flex items-center">
            <button onClick={() => navigate('/')} className="hover:text-white transition-colors">Home</button>
          </li>
          <li>
            <div className="flex items-center">
              <ChevronRight className="w-3 h-3 mx-1 text-white/40" />
              <button onClick={() => navigate('/shop')} className="hover:text-white transition-colors">Shop</button>
            </div>
          </li>
          <li>
            <div className="flex items-center">
              <ChevronRight className="w-3 h-3 mx-1 text-white/40" />
              <button onClick={() => navigate(`/shop?category=${product.category}`)} className="hover:text-white transition-colors">{product.category}</button>
            </div>
          </li>
          <li aria-current="page">
            <div className="flex items-center">
              <ChevronRight className="w-3 h-3 mx-1 text-white/40" />
              <span className="text-white/60">{product.name}</span>
            </div>
          </li>
        </ol>
      </nav>

      <div className="flex flex-col lg:flex-row gap-16">
        {/* Images */}
        <div className="lg:w-1/2">
          <div className="relative aspect-[3/4] overflow-hidden bg-white/5 border border-white/10">
            {showVirtualTryOn ? (
              <div className="absolute inset-0 bg-[#0a0a0a] flex flex-col items-center justify-center p-8 text-center animate-in fade-in zoom-in duration-500">
                {/* Fake virtual try-on concept */}
                <Sparkles className="h-12 w-12 text-[#c5a059] mb-4" />
                <h3 className="serif-font text-2xl text-white mb-2">Virtual Try-On Active</h3>
                <p className="text-[12px] text-white/60 mb-6">Position your camera to see how this looks on you.</p>
                <div className="h-64 w-48 border border-white/20 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-white/5 animate-pulse"></div>
                  <img src={product.image} className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-50" alt="overlay" />
                  <span className="relative z-10 text-[9px] uppercase tracking-widest text-[#0a0a0a] bg-[#c5a059] px-2 py-1">Camera feed</span>
                </div>
                <button className="mt-8 px-6 py-2 border border-white/20 text-[10px] uppercase tracking-widest text-white hover:border-white transition-colors" onClick={() => setShowVirtualTryOn(false)}>Close Try-On</button>
              </div>
            ) : (
              <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-luminosity opacity-80 hover:mix-blend-normal transition-all duration-700" />
            )}
            
            {!showVirtualTryOn && product.category !== 'Accessories' && (
              <button 
                onClick={() => setShowVirtualTryOn(true)}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#0a0a0a]/80 border border-white/20 backdrop-blur px-6 py-3 text-[10px] uppercase tracking-widest text-white hover:border-white transition-colors flex items-center gap-2"
              >
                <Sparkles className="h-3 w-3 text-[#c5a059]" /> Try Before You Buy
              </button>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="lg:w-1/2 flex flex-col">
          <div className="mb-2">
            <h2 className="text-[10px] uppercase tracking-widest text-white/40 mb-4">{product.brand}</h2>
            <h1 className="serif-font text-5xl md:text-6xl text-white leading-tight mb-6">{product.name}</h1>
            <p className="serif-font text-3xl text-white">₹{product.price}</p>
          </div>
          
          <div className="mt-10">
            <h3 className="text-[10px] uppercase tracking-widest text-white/40 mb-4">Color: <span className="text-white ml-2">{selectedColor}</span></h3>
            <div className="flex gap-4">
              {product.colors.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={cn(
                    "h-8 w-8 rounded-none border transition-all relative after:content-[''] after:absolute after:-bottom-3 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:rounded-full after:transition-opacity",
                    selectedColor === color ? "border-white after:opacity-100 after:bg-[#c5a059]" : "border-white/20 after:opacity-0"
                  )}
                  title={color}
                >
                  <div className="h-full w-full" style={{ backgroundColor: color.toLowerCase() === 'black/red' ? 'darkred' : color.toLowerCase() || '#ccc' }}></div>
                </button>
              ))}
            </div>
          </div>

          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-12">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[10px] uppercase tracking-widest text-white/40">Size</h3>
                {/* Size Recommendation Tool trigger */}
                <button 
                  className="text-[10px] uppercase tracking-widest text-[#c5a059] flex items-center gap-2 hover:text-white transition-colors pb-1 border-b border-[#c5a059]"
                  onClick={() => document.getElementById('size-rec')?.classList.toggle('hidden')}
                >
                  <Ruler className="h-3 w-3" /> Size Guide
                </button>
              </div>

              {/* Size recommendation hidden box */}
              <div id="size-rec" className="hidden glass-card p-6 mb-8 text-[12px] animate-in slide-in-from-top-2">
                <p className="text-[#c5a059] uppercase tracking-widest text-[10px] mb-4">Find your size</p>
                <div className="flex gap-4 items-end">
                  <div>
                    <label className="text-white/40 block mb-2 uppercase tracking-widest text-[10px]">Height (cm)</label>
                    <input type="number" value={height} onChange={e=>setHeight(e.target.value)} className="w-24 px-3 py-2 bg-transparent border border-white/20 text-white focus:outline-none focus:border-[#c5a059]" placeholder="175" />
                  </div>
                  <div>
                    <label className="text-white/40 block mb-2 uppercase tracking-widest text-[10px]">Weight (kg)</label>
                    <input type="number" value={weight} onChange={e=>setWeight(e.target.value)} className="w-24 px-3 py-2 bg-transparent border border-white/20 text-white focus:outline-none focus:border-[#c5a059]" placeholder="70" />
                  </div>
                  <button className="px-6 py-2 border border-[#c5a059] text-[10px] uppercase tracking-widest text-[#c5a059] hover:bg-[#c5a059] hover:text-[#0a0a0a] transition-colors h-[38px]" onClick={handleSuggestSize}>Suggest</button>
                </div>
                {recommendedSize && (
                  <div className="mt-4 text-[#c5a059]">
                    {recommendedSize.includes('Please refer') || recommendedSize.includes('Try') ? (
                      <p>{recommendedSize}</p>
                    ) : (
                      <p>We recommend size: <strong className="text-lg text-white ml-2">{recommendedSize}</strong></p>
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-4 gap-4">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "flex h-12 items-center justify-center border text-[10px] uppercase tracking-widest transition-colors",
                      selectedSize === size
                        ? "border-[#c5a059] text-[#c5a059] bg-[#c5a059]/10"
                        : "border-white/20 text-white/60 hover:border-white hover:text-white"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 flex gap-4">
            <button className="flex-1 border bg-[#c5a059] border-[#c5a059] text-[#0a0a0a] hover:bg-transparent hover:text-[#c5a059] transition-all py-4 text-[11px] uppercase tracking-widest font-bold flex items-center justify-center gap-2" onClick={handleAddToCart}>
              <ShoppingBag className="h-4 w-4" /> Add to Bag
            </button>
            <button 
              className={cn("w-16 shrink-0 flex items-center justify-center border transition-colors", wishlist.includes(product.id) ? "border-[#c5a059] text-[#c5a059]" : "border-white/20 text-white/60 hover:text-white hover:border-white")}
              onClick={() => toggleWishlist(product.id)}
            >
              <Heart className={cn("h-5 w-5", wishlist.includes(product.id) && "fill-current")} />
            </button>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 text-white/60 font-light">
            <h3 className="text-[10px] uppercase tracking-widest text-[#c5a059] mb-4">Description</h3>
            <p className="text-[14px] leading-relaxed mb-6">{product.description}</p>
            <ul className="space-y-4 text-[12px] uppercase tracking-wider text-white/40">
              <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#c5a059]" /> Premium quality material</li>
              <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#c5a059]" /> Free shipping over ₹2000</li>
              <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#c5a059]" /> 14-day return policy</li>
            </ul>
          </div>
        </div>
      </div>
      
      {/* Similar products */}
      <div className="mt-32 pt-16 border-t border-white/10">
        <h2 className="serif-font text-4xl text-white mb-10">You might also like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {mockProducts.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4).map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
