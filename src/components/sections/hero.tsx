import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
        <div 
            aria-hidden="true" 
            className="absolute inset-0 top-[-10rem] grid grid-cols-2 -space-x-52 opacity-40 dark:opacity-20"
        >
            <div className="h-56 bg-gradient-to-br from-primary to-purple-400 blur-[106px] dark:from-purple-700"></div>
            <div className="h-32 bg-gradient-to-r from-cyan-400 to-sky-300 blur-[106px] dark:to-indigo-600"></div>
        </div>
      <div className="container mx-auto max-w-7xl px-4 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
          Zenith Nodes Minecraft Hosting
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Experience unparalleled performance and reliability. Pricing starts from just <span className="text-accent font-semibold">$0.9/GB RAM</span>.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold text-lg shadow-lg shadow-primary/30 transition-all duration-300 transform hover:scale-105">
            <Link href="#pricing">Buy Now</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground font-semibold text-lg shadow-lg shadow-accent/20 transition-all duration-300 transform hover:scale-105">
            <Link href="#features">See Plans</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
