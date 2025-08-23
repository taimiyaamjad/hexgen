import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CreateServer() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white">Ready to Start Your Adventure?</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Create your server in just a few clicks and join thousands of players on our high-performance network.
        </p>
        <div className="mt-8">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg shadow-lg shadow-accent/30 transition-all duration-300 transform hover:scale-105">
            <Link href="/login">Create Your Server Now</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
