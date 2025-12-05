import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export default function CreateServer() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid lg:grid-cols-2 items-center gap-12">
            <div className="text-center lg:text-left">
                <h2 className="text-3xl md:text-4xl font-bold text-white">Create your Dream Server today!</h2>
                <p className="mt-4 text-lg text-muted-foreground">
                    Anyone can create their own Minecraft or VPS server easily. Change configurations, versions, install plugins or mods, or get full root access on a VPS. It's all possible with our powerful hosting.
                </p>
                <div className="mt-8">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg shadow-lg shadow-primary/30 transition-all duration-300 transform hover:scale-105">
                    <Link href="/login">Order Now</Link>
                </Button>
                </div>
            </div>
             <div className="relative">
                 <Image 
                    src="https://images.unsplash.com/photo-1533908279087-2448f4554f18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxDb21wdXRlciUyMGRhcmt8ZW58MHx8fHwxNzY0OTM3MzE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Minecraft Character"
                    width={600}
                    height={400}
                    className="rounded-lg"
                    data-ai-hint="computer dark"
                 />
            </div>
        </div>
      </div>
    </section>
  );
}
