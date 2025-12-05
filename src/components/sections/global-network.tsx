import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

const GlowingDot = ({ top, left, color = 'primary' }: { top: string; left: string; color?: 'primary' | 'accent' }) => {
    const glowClass = color === 'primary' ? 'glow-blue' : 'glow-yellow';
    const bgClass = color === 'primary' ? 'bg-primary' : 'bg-accent';

    return (
        <div className="absolute" style={{ top, left }}>
            <div className={`relative w-3 h-3 md:w-4 md:h-4 ${bgClass} rounded-full ${glowClass}`}>
                <div className="absolute inset-0 rounded-full bg-inherit animate-ping"></div>
            </div>
        </div>
    );
};

const locations = [
    { name: "Germany", top: "33%", left: "50%" },
    { name: "Belgium", top: "35%", left: "48%" },
    { name: "India", top: "52%", left: "66%" },
    { name: "Taiwan", top: "48%", left: "78%" },
    { name: "USA (East)", top: "40%", left: "25%" },
    { name: "USA (West)", top: "42%", left: "18%" },
];

export default function GlobalNetwork() {
  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Our Global Network</h2>
          <p className="mt-4 text-lg text-muted-foreground">Deploy your server in a location near you for the lowest latency.</p>
        </div>
        <div className="relative aspect-video max-w-5xl mx-auto animate-fade-in-up" style={{animationDelay: '150ms'}}>
           <Image
                src="https://images.unsplash.com/photo-1666677763001-1c304bc12de8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxOaWdodCUyMG1hcCUyMGltYWdlfGVufDB8fHx8MTc2NDkzNzIyOHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Dotted world map"
                layout="fill"
                objectFit="contain"
                data-ai-hint="world map"
            />
           <GlowingDot top="33%" left="50%" color="primary" /> 
           <GlowingDot top="35%" left="48%" color="accent" /> 
           <GlowingDot top="52%" left="66%" color="accent" />
           <GlowingDot top="48%" left="78%" color="primary" /> 
           <GlowingDot top="40%" left="25%" color="primary" /> 
           <GlowingDot top="42%" left="18%" color="accent" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-8 mt-12">
            {locations.map((loc, index) => (
                <div key={loc.name} className="animate-fade-in-up" style={{ animationDelay: `${index * 150 + 300}ms` }}>
                    <Card className="bg-background border-border/60 text-center hover:-translate-y-2 transition-transform duration-300">
                        <CardContent className="p-4">
                            <p className="text-lg font-semibold text-white">{loc.name}</p>
                        </CardContent>
                    </Card>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}
