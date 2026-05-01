import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="h-12 border-t border-white/10 bg-[#0a0a0a] flex items-center shrink-0">
      <div className="mx-auto w-full max-w-7xl flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 lg:px-10 text-[10px] uppercase tracking-widest text-white/40">
        <div className="flex gap-4 md:gap-8 mb-2 md:mb-0">
          <span>24/7 Support: +91 91234 56789</span>
          <span className="hidden sm:inline">Secure UPI & Card Payments</span>
        </div>
        <div className="flex gap-4 md:gap-6">
          <span className="text-[#c5a059]">First-time user discount applied</span>
          <span>&copy; {new Date().getFullYear()} StyleSphere</span>
        </div>
      </div>
    </footer>
  );
}
