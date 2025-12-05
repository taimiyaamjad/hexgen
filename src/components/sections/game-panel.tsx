import Image from "next/image";
import { CheckCircle } from "lucide-react";
import { Card } from "../ui/card";

const panelFeatures = [
    "One-Click Plugin Installer",
    "Full File Manager Access",
    "Easy Egg Changer",
    "Live Server Console",
    "Automated Backups",
    "Advanced Server Configuration"
];

export default function GamePanel() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Powerful & Custom Game Panel</h2>
          <p className="mt-4 text-lg text-muted-foreground">Manage your server with ease using our intuitive and feature-rich control panel.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
                 <Card className="overflow-hidden border-primary/20 shadow-lg shadow-primary/10">
                     <Image
                        src="https://images.unsplash.com/photo-1684514038272-d0476d13b7fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxkYXRhYmFzZSUyMGRhcmt8ZW58MHx8fHwxNzY0OTM3Mzg1fDA&ixlib=rb-4.1.0&q=80&w=1080"
                        alt="Game Panel Screenshot"
                        width={800}
                        height={600}
                        className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
                        data-ai-hint="dashboard computer"
                    />
                 </Card>
            </div>
            <div className="space-y-6">
                <p className="text-lg text-muted-foreground">Our custom-built panel is designed for both novice and expert users, giving you full control over your server without the hassle.</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {panelFeatures.map((feature, index) => (
                        <li key={index} className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-accent" />
                            <span className="text-white">{feature}</span>
                        </li>
                    ))}
                </ul>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     <Card className="overflow-hidden border-accent/20 shadow-lg shadow-accent/10">
                        <Image
                            src="https://images.unsplash.com/photo-1594845222818-9097c52dabb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxNaW5lY3JhZnQlMjB8ZW58MHx8fHwxNzY0OTM3NDM0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                            alt="Panel Feature 1"
                            width={400}
                            height={300}
                            className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
                            data-ai-hint="file manager"
                        />
                     </Card>
                     <Card className="overflow-hidden border-accent/20 shadow-lg shadow-accent/10">
                        <Image
                            src="https://images.unsplash.com/photo-1552361308-5b91dc7a3afd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxHdGElMjA1JTIwZGFyayUyMHxlbnwwfHx8fDE3NjQ5Mzc2MDh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                            alt="Panel Feature 2"
                            width={400}
                            height={300}
                            className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
                            data-ai-hint="server configuration"
                        />
                     </Card>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
