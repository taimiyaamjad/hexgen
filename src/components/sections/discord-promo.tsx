import { Button } from "@/components/ui/button";
import { Gift } from "lucide-react";
import Link from "next/link";

export default function DiscordPromo() {
  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="bg-background rounded-lg p-8 md:p-12 border border-primary/20 shadow-lg shadow-primary/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="bg-primary/10 p-4 rounded-full">
              <Gift className="w-10 h-10 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white">Get a Free VPS!</h2>
              <p className="text-muted-foreground mt-1">
                Invite friends to our Discord server and earn credits towards a free VPS.
              </p>
            </div>
          </div>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg shadow-lg shadow-primary/30 transition-all duration-300 transform hover:scale-105 flex-shrink-0">
            <Link href="#">Join Discord</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
