"use client";

import { useState, useEffect } from "react";

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    // Target date: August 27, 2026 at 11:30 AM IST (UTC+5:30)
    const targetDate = new Date("2026-08-27T11:30:00+05:30").getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    updateTimer();
    const timerId = setInterval(updateTimer, 1000);

    return () => clearInterval(timerId);
  }, []);

  if (!mounted) return <div className="h-64" />; // Prevent hydration mismatch

  return (
    <section className="relative w-full max-w-4xl mx-auto px-8 py-24 mt-12 flex flex-col items-center justify-center border-t border-[#E5E0D8]">
      <p className="text-[10px] tracking-[0.4em] uppercase text-[#9A958E] mb-12 text-center">
        Counting down to forever
      </p>
      
      <div className="flex items-center gap-4 md:gap-12 text-center">
        <div className="flex flex-col items-center min-w-[60px] md:min-w-[100px]">
          <span className="font-cormorant-garamond text-5xl md:text-7xl text-[#1C1A17] italic mb-2">{timeLeft.days}</span>
          <span className="text-[9px] tracking-[0.2em] uppercase text-[#9A958E]">Days</span>
        </div>
        
        <span className="font-cormorant-garamond text-3xl md:text-5xl text-[#E5E0D8] -mt-6">:</span>
        
        <div className="flex flex-col items-center min-w-[60px] md:min-w-[100px]">
          <span className="font-cormorant-garamond text-5xl md:text-7xl text-[#1C1A17] italic mb-2">{String(timeLeft.hours).padStart(2, '0')}</span>
          <span className="text-[9px] tracking-[0.2em] uppercase text-[#9A958E]">Hours</span>
        </div>
        
        <span className="font-cormorant-garamond text-3xl md:text-5xl text-[#E5E0D8] -mt-6">:</span>
        
        <div className="flex flex-col items-center min-w-[60px] md:min-w-[100px]">
          <span className="font-cormorant-garamond text-5xl md:text-7xl text-[#1C1A17] italic mb-2">{String(timeLeft.minutes).padStart(2, '0')}</span>
          <span className="text-[9px] tracking-[0.2em] uppercase text-[#9A958E]">Mins</span>
        </div>
        
        <span className="font-cormorant-garamond text-3xl md:text-5xl text-[#E5E0D8] -mt-6">:</span>
        
        <div className="flex flex-col items-center min-w-[60px] md:min-w-[100px]">
          <span className="font-cormorant-garamond text-5xl md:text-7xl text-[#1C1A17] italic mb-2">{String(timeLeft.seconds).padStart(2, '0')}</span>
          <span className="text-[9px] tracking-[0.2em] uppercase text-[#9A958E]">Secs</span>
        </div>
      </div>
    </section>
  );
}
