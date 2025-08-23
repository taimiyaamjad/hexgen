import { Card, CardContent } from "@/components/ui/card"
import { Gamepad2, Server, Bot, Cuboid } from "lucide-react"

const services = [
    { name: "Minecraft Hosting", icon: <Cuboid className="w-12 h-12 text-primary" />, price: "from $0.9 / GB" },
    { name: "Game Hosting", icon: <Gamepad2 className="w-12 h-12 text-primary" />, price: "from $1.2 / GB" },
    { name: "Dedicated Hosting", icon: <Server className="w-12 h-12 text-primary" />, price: "from $99 / mo" },
    { name: "VPS Hosting", icon: <Server className="w-12 h-12 text-primary" />, price: "from $15 / mo" },
    { name: "Discord Bot Hosting", icon: <Bot className="w-12 h-12 text-primary" />, price: "from $2.5 / mo" },
]

export default function ServicesCarousel() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {services.map((service, index) => (
              <div key={index} className="p-1">
                <Card className="bg-secondary border-primary/20 hover:border-primary transition-all duration-300 transform hover:-translate-y-2 group">
                  <CardContent className="flex flex-col items-center justify-center text-center p-6 gap-4">
                    {service.icon}
                    <span className="text-xl font-semibold text-white group-hover:text-primary transition-colors duration-300">{service.name}</span>
                    <p className="text-sm text-muted-foreground">{service.price}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
        </div>
      </div>
    </section>
  )
}
