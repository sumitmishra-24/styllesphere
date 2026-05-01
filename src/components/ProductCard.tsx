import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { Product } from '../types';
import { useAppStore } from '../store';
import { Badge } from './ui/badge';

interface ProductCardProps {
  product: Product;
  key?: React.Key;
}

export function ProductCard({ product }: ProductCardProps) {
  const { wishlist, toggleWishlist } = useAppStore();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="group relative flex flex-col h-full">
      <div className="relative aspect-[3/4] overflow-hidden bg-white/5">
        <Link to={`/product/${product.id}`} className="absolute inset-0">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover mix-blend-luminosity opacity-80 transition-all duration-700 group-hover:mix-blend-normal group-hover:scale-105 group-hover:opacity-100"
            loading="lazy"
          />
        </Link>
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-none bg-black/40 backdrop-blur border border-white/20 transition-transform hover:scale-110"
          aria-label="Add to wishlist"
        >
          <Heart
            className={`h-3 w-3 transition-colors ${
              isWishlisted ? 'fill-[#c5a059] text-[#c5a059]' : 'text-white/60'
            }`}
          />
        </button>
        {product.stock < 10 && (
          <div className="absolute top-4 left-4 bg-white text-black px-3 py-1 text-[9px] uppercase font-bold tracking-widest">
            Few left
          </div>
        )}
      </div>

      <div className="pt-4 flex justify-between h-full items-start">
        <div className="flex flex-col">
          <p className="text-[10px] uppercase text-white/40 tracking-widest mb-1">
            {product.brand}
          </p>
          <Link to={`/product/${product.id}`} className="group-hover:text-white/80 transition-colors">
            <h3 className="serif-font text-xl">{product.name}</h3>
          </Link>
          <div className="flex gap-1 mt-1 items-center">
            <span className="text-[#c5a059] text-[10px]">
              {Array.from({ length: Math.round(product.rating) }).map((_, i) => '★').join('')}
              {Array.from({ length: 5 - Math.round(product.rating) }).map((_, i) => '☆').join('')}
            </span>
            <span className="text-[10px] text-white/30 ml-1">{product.rating}</span>
          </div>
        </div>
        <div className="text-right flex flex-col justify-between items-end h-full min-h-[60px]">
          <p className="serif-font text-lg">₹{product.price}</p>
        </div>
      </div>
    </div>
  );
}
