import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, User, Search, Menu, X } from 'lucide-react';
import { useAppStore } from '../../store';
import { Badge } from '../ui/badge';
import { cn } from '../../lib/utils';
import { Button } from '../ui/button';

export function Navbar() {
  const { cart, wishlist, user, logout } = useAppStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Men', path: '/shop?category=Men' },
    { name: 'Women', path: '/shop?category=Women' },
  ];

  return (
    <header className="sticky top-0 z-50 h-20 border-b border-white/10 bg-[#0a0a0a] shrink-0">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-12">
          <button 
            className="p-2 -ml-2 mr-2 md:hidden text-white/80 hover:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <Link to="/" className="serif-font text-3xl italic tracking-tighter text-white">
            StyleSphere
          </Link>
          <nav className="hidden md:flex gap-8 text-[11px] uppercase tracking-widest text-white/60">
            {navLinks.map(link => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "hover:text-white transition-colors",
                  location.pathname === link.path && !location.search && link.path === '/' ? "text-white" : "",
                  location.pathname + location.search === link.path ? "text-white" : ""
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex relative items-center border-b border-white/20 pb-1">
            <Search className="h-4 w-4 text-white/40 absolute left-0" />
            <span className="text-[10px] text-white/40 uppercase ml-6 mr-2 opacity-0">Search</span>
            <input type="text" placeholder="Search" className="w-32 h-4 bg-transparent text-[10px] uppercase text-white placeholder:text-white/40 focus:outline-none focus:w-48 transition-all pl-6" />
          </div>
          
          <div className="flex items-center space-x-4 text-white/60">
            <Link to="/profile?tab=wishlist" className="hover:text-white transition-colors relative">
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-2 w-2 rounded-full bg-[#c5a059]"></span>
              )}
            </Link>
            <Link to="/profile" className="hover:text-white transition-colors">
              <User className="h-5 w-5" />
            </Link>
            <Link to="/cart" className="hover:text-white transition-colors relative">
              <ShoppingBag className="h-5 w-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#c5a059] text-[9px] text-[#0a0a0a] font-bold">
                  {cartItemsCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0a0a0a] px-4 py-4 space-y-4">
          {navLinks.map(link => (
            <Link
              key={link.name}
              to={link.path}
              className="block text-[11px] uppercase tracking-widest text-white/80 hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          {user?.role === 'admin' && (
            <Link
              to="/admin"
              className="block text-[11px] uppercase tracking-widest text-white/80 hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              Admin Dashboard
            </Link>
          )}
          {user ? (
            <Button variant="outline" className="w-full justify-start text-[11px] uppercase tracking-widest border-white/20 text-white hover:bg-white hover:text-[#0a0a0a]" onClick={() => { logout(); setIsMenuOpen(false); }}>
              Log Out
            </Button>
          ) : (
            <Link to="/login" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full bg-[#c5a059] text-[#0a0a0a] hover:bg-[#c5a059]/90 text-[11px] uppercase tracking-widest border-none">Log In</Button>
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
