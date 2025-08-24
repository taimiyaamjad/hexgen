"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const services = [
    { 
        title: "Minecraft Hosting",
        price: "$0.9",
        period: "per /GB RAM"
    },
    { 
        title: "VPS Hosting",
        price: "$15",
        period: "per /mo"
    }
];

export default function Hero() {
  const [currentService, setCurrentService] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentService((prev) => (prev + 1) % services.length);
    setTimeout(() => setIsAnimating(false), 500); 
  };

  const handlePrev = () => {
     if (isAnimating) return;
    setIsAnimating(true);
    setCurrentService((prev) => (prev - 1 + services.length) % services.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <section className="relative py-20 md:py-32 overflow-hidden bg-background">
        <div 
            aria-hidden="true" 
            className="absolute inset-0 top-[-10rem] grid grid-cols-2 -space-x-52 opacity-20"
        >
            <div className="h-56 bg-gradient-to-br from-primary to-blue-400 blur-[106px] dark:from-blue-700"></div>
            <div className="h-32 bg-gradient-to-r from-cyan-400 to-sky-300 blur-[106px] dark:to-indigo-600"></div>
        </div>
      <div className="container mx-auto max-w-7xl px-4 text-center relative z-10 animate-fade-in-up">
        <div className="flex justify-center items-center gap-4">
            <Button variant="outline" size="icon" className="rounded-full bg-card/50" onClick={handlePrev}>
                <ChevronLeft />
            </Button>
            <div className="relative w-[450px] md:w-[700px] overflow-hidden h-[50px] md:h-[72px]">
                 {services.map((service, index) => (
                    <h1 key={index} className={cn(
                        "absolute w-full text-4xl md:text-6xl font-bold tracking-tighter text-white transition-transform duration-500 ease-in-out",
                        {'transform translate-x-0': index === currentService},
                        {'transform -translate-x-full': index < currentService},
                        {'transform translate-x-full': index > currentService}
                    )}>
                        {service.title}
                    </h1>
                ))}
            </div>
            <Button variant="outline" size="icon" className="rounded-full bg-card/50" onClick={handleNext}>
                <ChevronRight />
            </Button>
        </div>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Aura Nodes Provides Most Cost Effective Yet Extremley Powerful & Best Hosting Services
        </p>
        <div className="mt-8">
            <p className="text-muted-foreground">Servers start at</p>
            <div className="relative h-[60px] overflow-hidden">
                 {services.map((service, index) => (
                    <div key={index} className={cn(
                        "absolute w-full transition-transform duration-500 ease-in-out",
                         {'transform translate-x-0': index === currentService},
                        {'transform -translate-x-full': index < currentService},
                        {'transform translate-x-full': index > currentService}
                    )}>
                        <p className="text-5xl font-bold text-white my-2">{service.price}</p>
                        <p className="text-muted-foreground">{service.period}</p>
                    </div>
                ))}
            </div>
        </div>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg shadow-lg shadow-primary/30 transition-all duration-300 transform hover:scale-105">
            <Link href="#pricing">See More <ArrowRight className="ml-2" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
