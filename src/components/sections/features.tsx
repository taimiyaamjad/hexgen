import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

const features = [
  {
    title: "NVMe SSD Storage",
    description: "Experience lightning-fast load times with our top-tier NVMe SSD storage.",
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 7h4"/><path d="M7 12h8"/><path d="M7 17h10"/></svg>
    ),
  },
  {
    title: "DDoS Protection",
    description: "Our robust DDoS protection keeps your server safe from attacks 24/7.",
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
    ),
  },
  {
    title: "Instant Setup",
    description: "Get your server up and running in minutes with our automated instant setup.",
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4-4"/><path d="M12 14v4"/><path d="M12 14H8"/><path d="M12 2a10 10 0 1 0 10 10c0-4.42-3.58-8-8-8.1"/></svg>
    ),
  },
  {
    title: "Fast Processors",
    description: "Powered by the latest high-clock-speed CPUs for lag-free gameplay.",
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="16" x="4" y="4" rx="2" ry="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>
    ),
  },
  {
    title: "24/7 Support",
    description: "Our expert support team is always available to help you with any issues.",
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
    ),
  },
    {
    title: "Global Network",
    description: "Low latency servers available worldwide for the best connection.",
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.5 12c0-5.25-4.25-9.5-9.5-9.5S2.5 6.75 2.5 12s4.25 9.5 9.5 9.5"/><path d="M12 2.5c2.76 0 5 2.24 5 5s-2.24 5-5 5-5-2.24-5-5"/><path d="M12 12.5c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5"/></svg>
    ),
    },
];

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Why Choose Zenith Nodes?</h2>
          <p className="mt-4 text-lg text-muted-foreground">We provide the best features to ensure your hosting experience is seamless.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-background border-border/60 hover:border-primary transition-all duration-300 transform hover:-translate-y-2 group">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="p-3 rounded-md bg-primary/10 text-primary group-hover:text-accent group-hover:bg-accent/10 transition-colors duration-300">
                  {feature.icon}
                </div>
                <div>
                  <CardTitle className="text-white group-hover:text-primary transition-colors duration-300">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardDescription className="p-6 pt-0 text-base text-muted-foreground">
                {feature.description}
              </CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
