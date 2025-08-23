import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ShieldCheck, Cpu, Zap, Star, Headphones } from "lucide-react"

const features = [
  {
    title: "NVMe SSD Storage",
    description: "All Aura Nodes Servers come with fast & latest NVMe SSD Storage Drives.",
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 7h4"/><path d="M7 12h8"/><path d="M7 17h10"/></svg>
    ),
  },
  {
    title: "DDoS Protection",
    description: "All Aura Nodes Servers come with DDOS Protection, Keeping your servers up 24/7.",
    icon: <ShieldCheck />,
  },
  {
    title: "Instant Setup",
    description: "Your Ordered Service will be setup in seconds after payment, truly rapid.",
    icon: <Zap />,
  },
  {
    title: "Highly Reviewed",
    description: "We are rated 4.7/5, making us one of the best & most trustworthy hosting solutions.",
    icon: <Star />,
  },
  {
    title: "Fast Processors",
    description: "Our servers are equipped with high performance Intel & AMD Processors.",
    icon: <Cpu />,
  },
  {
    title: "Fast & Best Support",
    description: "Aura Nodes strives to ensure customer satisfaction by providing them Fast Support 24/7.",
    icon: <Headphones />,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-white">The features you deserve</h2>
          <p className="mt-4 text-lg text-muted-foreground">These are some of the benefits of being a Aura Nodes Customer.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
              <Card className="bg-background border-border/20 hover:border-primary transition-all duration-300 transform hover:-translate-y-2 group h-full">
                <CardHeader className="flex flex-row items-center gap-4 p-4">
                  <div className="p-3 rounded-md bg-primary/10 text-primary transition-colors duration-300">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-white text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardDescription className="p-4 pt-0 text-base text-muted-foreground">
                  {feature.description}
                </CardDescription>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
