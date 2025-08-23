import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Hero() {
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
            <Button variant="outline" size="icon" className="rounded-full bg-card/50">
                <ChevronLeft />
            </Button>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">
                Minecraft Hosting
            </h1>
            <Button variant="outline" size="icon" className="rounded-full bg-card/50">
                <ChevronRight />
            </Button>
        </div>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Aura Nodes Provides Most Cost Effective Yet Extremley Powerful & Best Minecraft Hosting Services
        </p>
        <div className="mt-8">
            <p className="text-muted-foreground">Servers start at</p>
            <p className="text-5xl font-bold text-white my-2">$0.9</p>
            <p className="text-muted-foreground">per /GB RAM</p>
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
