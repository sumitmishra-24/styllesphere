import React, { useState, useEffect } from 'react';
import { Timer } from 'lucide-react';

export function FlashSaleTimer() {
  // Set sale end date to 2 days from now for demo purposes
  const [saleEndTime] = useState(() => {
    const d = new Date();
    d.setHours(d.getHours() + 47); // 47 hours remaining
    return d.getTime();
  });

  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = saleEndTime - now;

      if (difference > 0) {
        setTimeLeft({
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)) + Math.floor(difference / (1000 * 60 * 60 * 24)) * 24, // Combine days into hours for big numbers
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [saleEndTime]);

  return (
    <div className="bg-[#c5a059] text-[#0a0a0a] py-12 px-4 shadow-[0_0_40px_rgba(197,160,89,0.3)] my-16 border-y border-[#c5a059]/50 relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #0a0a0a 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between text-center md:text-left relative z-10">
        <div className="mb-8 md:mb-0">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
            <Timer className="h-6 w-6" />
            <h2 className="text-[14px] uppercase tracking-[0.3em] font-bold">Midnight Couture Flash Sale</h2>
          </div>
          <p className="font-serif text-3xl md:text-4xl">Up to <span className="font-bold">60%</span> off premium collections.</p>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-center">
            <div className="w-20 h-24 bg-[#0a0a0a] flex items-center justify-center text-[#c5a059] text-5xl font-serif font-light shadow-2xl relative overflow-hidden">
              <div className="absolute inset-x-0 h-[1px] bg-white/20 top-1/2"></div>
              {timeLeft.hours.toString().padStart(2, '0')}
            </div>
            <span className="text-[10px] uppercase tracking-widest mt-3 font-bold">Hours</span>
          </div>
          <span className="text-4xl pb-8 opacity-50">:</span>
          <div className="flex flex-col items-center">
            <div className="w-20 h-24 bg-[#0a0a0a] flex items-center justify-center text-[#c5a059] text-5xl font-serif font-light shadow-2xl relative overflow-hidden">
              <div className="absolute inset-x-0 h-[1px] bg-white/20 top-1/2"></div>
              {timeLeft.minutes.toString().padStart(2, '0')}
            </div>
            <span className="text-[10px] uppercase tracking-widest mt-3 font-bold">Minutes</span>
          </div>
          <span className="text-4xl pb-8 opacity-50">:</span>
          <div className="flex flex-col items-center">
            <div className="w-20 h-24 bg-[#0a0a0a] flex items-center justify-center text-[#c5a059] text-5xl font-serif font-light shadow-2xl relative overflow-hidden">
              <div className="absolute inset-x-0 h-[1px] bg-white/20 top-1/2"></div>
              {timeLeft.seconds.toString().padStart(2, '0')}
            </div>
            <span className="text-[10px] uppercase tracking-widest mt-3 font-bold">Seconds</span>
          </div>
        </div>
      </div>
    </div>
  );
}
