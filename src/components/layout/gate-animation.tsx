"use client";

import { useState, useEffect } from 'react';
import { Orbit } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function GateAnimation({ children }: { children: React.ReactNode }) {
  const [isAnimating, setIsAnimating] = useState(true);
  const [isOpening, setIsOpening] = useState(false);
  const [isLogoFading, setIsLogoFading] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const logoTimer = setTimeout(() => {
      setIsLogoFading(true);
    }, 1200); 

    const openTimer = setTimeout(() => {
      setIsOpening(true);
    }, 1500);

    const finishTimer = setTimeout(() => {
      setIsAnimating(false);
      document.body.style.overflow = 'auto';
    }, 2500); 

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(openTimer);
      clearTimeout(finishTimer);
      document.body.style.overflow = 'auto';
    };
  }, []);

  if (!isAnimating) {
    return <>{children}</>;
  }

  return (
    <div className="relative">
      {children}
      <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
         <div className={cn(
            "absolute z-20 flex items-center justify-center gap-4 transition-opacity duration-500",
            isLogoFading ? "animate-logo-fade" : "opacity-100"
          )}>
            <Orbit className="h-16 w-16 text-white animate-spin-slow" />
            <span className="text-5xl font-bold tracking-tighter text-white">Aura Nodes</span>
        </div>

        <div className={cn(
          "absolute top-0 left-0 h-full w-1/2 bg-primary transform-gpu",
          isOpening && "animate-gate-left"
        )}></div>
        <div className={cn(
          "absolute top-0 right-0 h-full w-1/2 bg-primary transform-gpu",
           isOpening && "animate-gate-right"
        )}></div>
      </div>
    </div>
  );
}
