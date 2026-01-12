import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navigation />
      
      <div className="pt-32 pb-20 px-6 bg-white border-b border-border/50">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <span className="text-primary font-semibold tracking-wider uppercase mb-4 block">Our Story</span>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8">
            Built on Purpose.
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Enovative INC was founded on a simple belief: that clarity is the most valuable asset a business can have. We exist to help brands articulate their value and connect with their audience.
          </p>
        </div>
      </div>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
            {/* Team/Office photo */}
            {/* office meeting creative clean minimalist */}
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
              alt="Our creative space" 
              className="object-cover w-full h-full"
            />
          </div>
          <div>
            <SectionHeader title="The Enovative Way" subtitle="Our Approach" />
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We don't believe in fluff. Every pixel, every word, and every strategy we deploy has a specific purpose. We combine rigorous strategic thinking with high-end aesthetics to create brands that don't just look good—they work.
            </p>
            
            <div className="space-y-6">
              {[
                { title: "Clarity", desc: "Removing the noise to reveal the essence." },
                { title: "Credibility", desc: "Design that commands trust instantly." },
                { title: "Consistency", desc: "A unified voice across every touchpoint." }
              ].map((val) => (
                <div key={val.title} className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xl font-display font-bold mb-2">{val.title}</h4>
                    <p className="text-muted-foreground">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-foreground text-background px-6">
        <div className="max-w-7xl mx-auto text-center">
          <SectionHeader title="Our Values" subtitle="What Drives Us" alignment="center" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16 text-left">
            <div className="p-8 border border-white/10 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
              <h3 className="text-2xl font-display font-bold mb-4 text-white">Excellence</h3>
              <p className="text-gray-400">We don't settle for "good enough." Every project is an opportunity to set a new standard.</p>
            </div>
            <div className="p-8 border border-white/10 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
              <h3 className="text-2xl font-display font-bold mb-4 text-white">Integrity</h3>
              <p className="text-gray-400">We are transparent, honest, and committed to doing what's right for our clients.</p>
            </div>
            <div className="p-8 border border-white/10 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
              <h3 className="text-2xl font-display font-bold mb-4 text-white">Innovation</h3>
              <p className="text-gray-400">We constantly explore new technologies and strategies to keep our clients ahead.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
