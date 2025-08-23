import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Gamepad2, Server, Bot, Cuboid } from "lucide-react"

const services = [
    { name: "Minecraft Hosting", icon: <Cuboid className="w-12 h-12 text-primary" /> },
    { name: "Game Hosting", icon: <Gamepad2 className="w-12 h-12 text-accent" /> },
    { name: "VPS Hosting", icon: <Server className="w-12 h-12 text-primary" /> },
    { name: "Discord Bot Hosting", icon: <Bot className="w-12 h-12 text-accent" /> },
    { name: "Minecraft Hosting Extra", icon: <Cuboid className="w-12 h-12 text-primary" /> },
    { name: "Game Hosting Extra", icon: <Gamepad2 className="w-12 h-12 text-accent" /> },
]

export default function ServicesCarousel() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {services.map((service, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
                <div className="p-1">
                  <Card className="bg-secondary border-border/60 hover:border-primary/50 transition-colors duration-300 group">
                    <CardContent className="flex flex-col items-center justify-center p-6 gap-4">
                      {service.icon}
                      <span className="text-xl font-semibold text-white group-hover:text-primary transition-colors duration-300">{service.name}</span>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  )
}
