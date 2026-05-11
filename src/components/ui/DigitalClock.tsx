import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export const DigitalClock = ({ className }: { className?: string }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`flex items-center gap-3 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full shadow-inner ${className}`}>
      <Clock size={16} className="text-primary animate-pulse" />
      <div className="flex flex-col">
        <span className="text-[11px] font-black text-white tabular-nums tracking-widest leading-none">
          {time.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </span>
        <span className="text-[7px] font-black text-slate-500 uppercase tracking-widest mt-0.5">
          {time.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short' })}
        </span>
      </div>
    </div>
  );
};
