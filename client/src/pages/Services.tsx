import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowRight, Palette, LineChart, Layout } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const services = [
    {
      id: "strategy",
      icon: <LineChart className="w-12 h-12 text-primary" />,
      title: "Brand Strategy",
      description: "The foundation of your business. We define who you are, who you serve, and why you matter.",
      features: ["Market Research", "Competitor Analysis", "Brand Positioning", "Voice & Tone Guidelines"]
    },
    {
      id: "identity",
      icon: <Palette className="w-12 h-12 text-primary" />,
      title: "Visual Identity",
      description: "Translating your strategy into a visual language that captivates and converts.",
      features: ["Logo Design", "Color Systems", "Typography Selection", "Brand Guidelines"]
    },
    {
      id: "digital",
      icon: <Layout className="w-12 h-12 text-primary" />,
      title: "Digital Systems",
      description: "Websites and marketing funnels built for performance, scalability, and user experience.",
      features: ["Web Design & Dev", "UX/UI Design", "Content Strategy", "SEO Optimization"]
    }
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navigation />
      
      <div className="pt-32 pb-20 px-6 bg-white border-b border-border/50">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <span className="text-primary font-semibold tracking-wider uppercase mb-4 block">Our Expertise</span>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8">
            Comprehensive Solutions.
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            From the initial spark of an idea to a fully realized digital ecosystem, we handle every aspect of your brand's growth.
          </p>
        </div>
      </div>

      <div className="py-24 px-6 max-w-7xl mx-auto space-y-32">
        {services.map((service, idx) => (
          <div key={service.id} className={`flex flex-col md:flex-row gap-16 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
            <div className="flex-1">
              <div className="mb-6 bg-primary/10 w-fit p-4 rounded-2xl">{service.icon}</div>
              <h2 className="text-4xl font-display font-bold mb-6">{service.title}</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-4 mb-8">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center font-medium">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/contact">
                <button className="flex items-center font-semibold text-primary hover:text-primary/80 transition-colors group">
                  Start a Project <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>
            <div className="flex-1 w-full">
              <div className="aspect-square bg-gray-100 rounded-2xl shadow-lg border border-border p-8 flex items-center justify-center">
                 {/* Abstract representation placeholder */}
                 <div className="text-gray-300 font-display text-9xl opacity-20 font-bold select-none">
                   0{idx + 1}
                 </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}
