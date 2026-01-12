import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ArrowRight, Layers, LayoutTemplate, Megaphone } from "lucide-react";
import { Link } from "wouter";
import { ServiceCard } from "@/components/ServiceCard";
import { SectionHeader } from "@/components/SectionHeader";
import { useProjects } from "@/hooks/use-projects";

export default function Home() {
  const { data: projects, isLoading } = useProjects();

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navigation />
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 overflow-hidden text-[#f0f0e8]">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-4xl animate-fade-in">
            <span className="text-primary font-semibold tracking-wider uppercase mb-6 block">
              Strategic Branding & Digital Systems
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-[1.1] mb-8 bg-[#292a3100] text-[#0b817b]">
              Be Heard <span className="italic text-[#0b817b]">Clearly.</span>
            </h1>
            <p className="text-xl md:text-2xl leading-relaxed max-w-2xl mb-10 text-[#0b817b]">If your business is not being chosen, it's not because you are bad. It's because people are not hearing you clearly.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <button className="px-8 py-4 text-white rounded-full font-semibold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 bg-[#0b817b]">
                  Start Your Project
                </button>
              </Link>
              <Link href="/work">
                <button className="px-8 py-4 border border-border rounded-full font-semibold text-lg hover:bg-gray-50 transition-all hover:-translate-y-0.5 bg-[#f2f0e9] text-[#1a1a1a]">
                  View Selected Work
                </button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gray-100 to-transparent -z-10 hidden lg:block" />
      </section>
      {/* Philosophy Section */}
      <section className="py-24 border-y border-white/5 text-[#f2f0e9] bg-[#f2f0e9] dark:bg-card dark:border-border/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader title="Clarity is Power" subtitle="Our Philosophy" />
              <p className="text-lg mb-6 leading-relaxed no-hover-teal text-[#1a1a1a] dark:text-foreground">
                In a saturated market, the clearest message wins. We don't just design pretty websites; we build strategic systems that communicate your value instantly.
              </p>
              <ul className="space-y-4 mt-8">
                {["Data-Driven Strategy", "Minimalist Aesthetics", "Conversion-Focused UX"].map((item) => (
                  <li key={item} className="flex items-center font-medium no-hover-teal text-[#1a1a1a] dark:text-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full mr-4" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              {/* Abstract visual representation of structure */}
              <div className="grid grid-cols-2 gap-4">
                <div className="h-64 rounded-2xl bg-[#202020]"></div>
                <div className="h-48 bg-primary/10 rounded-2xl mt-16"></div>
                <div className="h-48 rounded-2xl -mt-16 bg-[#1a1a1ac7]"></div>
                <div className="h-64 bg-white/5 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Services Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader title="How We Help" subtitle="Our Expertise" alignment="center" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <ServiceCard 
              title="Brand Strategy"
              description="Defining your voice, positioning, and core values to resonate with your ideal audience."
              icon={<Layers className="w-8 h-8" />}
              href="/services"
            />
            <ServiceCard 
              title="Visual Identity"
              description="Crafting logos, typography, and color systems that make your brand unforgettable."
              icon={<LayoutTemplate className="w-8 h-8" />}
              href="/services"
            />
            <ServiceCard 
              title="Marketing Systems"
              description="Building digital ecosystems that drive engagement, leads, and measurable growth."
              icon={<Megaphone className="w-8 h-8" />}
              href="/services"
            />
          </div>
        </div>
      </section>
      {/* Selected Work Preview */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <SectionHeader title="Selected Work" subtitle="Our Portfolio" />
            <Link href="/work" className="hidden md:flex items-center text-primary font-semibold hover:underline mb-12">
              View All Projects <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2].map(i => (
                <div key={i} className="h-96 bg-muted rounded-xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects?.slice(0, 2).map((project) => (
                <Link key={project.id} href={`/work`} className="group block">
                  <div className="relative overflow-hidden rounded-xl aspect-[4/3] mb-6">
                    {/* Image placeholder logic */}
                    <div className="absolute inset-0 bg-muted animate-pulse" /> 
                    <img 
                      src={project.imageUrl} 
                      alt={project.title} 
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground">{project.category}</p>
                </Link>
              ))}
            </div>
          )}
          
          <div className="mt-12 text-center md:hidden">
            <Link href="/work" className="inline-flex items-center text-primary font-semibold hover:underline">
              View All Projects <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-32 text-center px-6 text-[#1a1a1a] dark:text-foreground bg-[#f0efe7] dark:bg-card">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-[#1a1a1a] dark:text-foreground">
            Ready to define your brand?
          </h2>
          <p className="text-xl text-gray-400 mb-10 leading-relaxed dark:text-muted-foreground">
            Let's build a system that turns your vision into a market-leading reality.
          </p>
          <Link href="/contact">
            <button className="px-10 py-5 bg-primary text-white rounded-full font-semibold text-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-1">
              Start a Conversation
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
