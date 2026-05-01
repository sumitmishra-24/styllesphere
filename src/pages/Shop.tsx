import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { mockProducts } from '../data';
import { ProductCard } from '../components/ProductCard';

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [showFilters, setShowFilters] = useState(false);
  const [selectedSort, setSelectedSort] = useState('recommended');

  const filteredProducts = useMemo(() => {
    let result = [...mockProducts];
    
    if (categoryParam) {
      result = result.filter(p => p.category === categoryParam);
    }
    
    if (selectedSort === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (selectedSort === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (selectedSort === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }
    
    return result;
  }, [categoryParam, selectedSort]);

  const categories = ['All', 'Men', 'Women', 'Shoes', 'Accessories'];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-8 border-b border-white/10">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-white/40 mb-2">Collection</p>
          <h1 className="serif-font text-4xl md:text-5xl text-white mb-2">
            {categoryParam ? categoryParam : 'All Products'}
          </h1>
          <p className="text-[12px] text-white/40">Showing {filteredProducts.length} items</p>
        </div>
        
        <div className="flex items-center gap-4 mt-6 md:mt-0">
          <button 
            onClick={() => setShowFilters(!showFilters)} 
            className="flex items-center gap-2 px-6 py-2 border border-white/20 text-[10px] uppercase tracking-widest hover:border-white transition-colors bg-transparent text-white"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>
          
          <select 
            value={selectedSort}
            onChange={(e) => setSelectedSort(e.target.value)}
            className="px-6 py-2 border border-white/20 text-[10px] uppercase tracking-widest hover:border-white transition-colors bg-transparent text-white focus:outline-none appearance-none cursor-pointer"
          >
            <option value="recommended" className="bg-[#0a0a0a]">Expected</option>
            <option value="price-low" className="bg-[#0a0a0a]">Low to High</option>
            <option value="price-high" className="bg-[#0a0a0a]">High to Low</option>
            <option value="rating" className="bg-[#0a0a0a]">Highest Rated</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Filters Sidebar */}
        {showFilters && (
          <aside className="w-full md:w-64 shrink-0 space-y-10 animate-in slide-in-from-left-4 fade-in duration-300">
            <div>
              <h3 className="text-[10px] uppercase tracking-widest text-[#c5a059] mb-6">Categories</h3>
              <ul className="space-y-4">
                {categories.map(cat => (
                  <li key={cat}>
                    <button 
                      onClick={() => {
                        if (cat === 'All') searchParams.delete('category');
                        else searchParams.set('category', cat);
                        setSearchParams(searchParams);
                      }}
                      className={`text-[12px] transition-colors flex w-full justify-between items-center ${
                        (categoryParam === cat) || (!categoryParam && cat === 'All')
                          ? 'text-white' 
                          : 'text-white/40 hover:text-white'
                      }`}
                    >
                      <span className={(categoryParam === cat) || (!categoryParam && cat === 'All') ? 'underline underline-offset-4' : ''}>{cat}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-[10px] uppercase tracking-widest text-[#c5a059] mb-6">Price</h3>
              <div className="space-y-4">
                <label className="flex items-center gap-3 text-[12px] text-white/80 cursor-pointer">
                  <input type="checkbox" className="rounded-none border-white/20 bg-transparent text-[#c5a059] focus:ring-1 focus:ring-[#c5a059] focus:ring-offset-0 focus:ring-offset-transparent" /> 
                  <span className="serif-font italic">Under ₹1000</span>
                </label>
                <label className="flex items-center gap-3 text-[12px] text-white/80 cursor-pointer">
                  <input type="checkbox" className="rounded-none border-white/20 bg-transparent text-[#c5a059] focus:ring-1 focus:ring-[#c5a059] focus:ring-offset-0 focus:ring-offset-transparent" /> 
                  <span className="serif-font italic">₹1000 - ₹2000</span>
                </label>
                <label className="flex items-center gap-3 text-[12px] text-white/80 cursor-pointer">
                  <input type="checkbox" className="rounded-none border-white/20 bg-transparent text-[#c5a059] focus:ring-1 focus:ring-[#c5a059] focus:ring-offset-0 focus:ring-offset-transparent" /> 
                  <span className="serif-font italic">Over ₹2000</span>
                </label>
              </div>
            </div>
            
            <div>
              <h3 className="text-[10px] uppercase tracking-widest text-[#c5a059] mb-6">Available Colors</h3>
              <div className="flex flex-wrap gap-3">
                {['bg-[#111]', 'bg-white', 'bg-blue-600', 'bg-yellow-600', 'bg-red-800', 'bg-amber-800', 'bg-gray-500'].map(cat => (
                  <button key={cat} className={`h-6 w-6 rounded-none border border-white/20 ${cat} hover:scale-110 transition-transform`} />
                ))}
              </div>
            </div>
          </aside>
        )}

        {/* Product Grid */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 flex-1 ${!showFilters ? 'xl:grid-cols-4 lg:grid-cols-4' : ''}`}>
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
          {filteredProducts.length === 0 && (
            <div className="col-span-full py-24 text-center">
              <p className="text-[12px] text-white/40 uppercase tracking-widest">No products found matching your criteria.</p>
              <button 
                className="mt-6 px-6 py-2 border border-white/20 text-[10px] uppercase tracking-widest hover:border-white transition-colors bg-transparent text-white"
                onClick={() => {
                  searchParams.delete('category');
                  setSearchParams(searchParams);
                }}
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
