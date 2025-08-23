import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export default function CreateServer() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid lg:grid-cols-2 items-center gap-12">
            <div className="text-center lg:text-left">
                <h2 className="text-3xl md:text-4xl font-bold text-white">Create your <br /><span className="text-primary">Dream</span> Minecraft server today!</h2>
                <p className="mt-4 text-lg text-muted-foreground">
                    Anyone can create his own Minecraft server easily, Change server configuration, change server version (Vanilla, Snapshot, Modpacks, Paper, Forge, Monial, Paper, Spigot...), change server egg or install plugins or mods whatever you want with our Minecraft hosting.
                </p>
                <div className="mt-8">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg shadow-lg shadow-primary/30 transition-all duration-300 transform hover:scale-105">
                    <Link href="/login">Order Now</Link>
                </Button>
                </div>
            </div>
             <div className="relative">
                 <Image 
                    src="https://placehold.co/600x400.png"
                    alt="Minecraft Character"
                    width={600}
                    height={400}
                    className="rounded-lg"
                    data-ai-hint="minecraft character"
                 />
            </div>
        </div>
      </div>
    </section>
  );
}
