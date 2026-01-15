import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
    return (
        <div className="w-full relative">
            {/* Hero Section */}
            <section className="sticky top-0 min-h-screen flex flex-col justify-center pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden bg-background z-0">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent -z-10" />
                <div className="container mx-auto max-w-6xl">
                    <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-700">
                        <p className="text-sm font-medium text-primary tracking-wider uppercase mb-6">
                            STRATEGIC BRANDING & VISUAL SYSTEMS
                        </p>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-foreground leading-[1.05] mb-8">
                            Be Heard <span className="text-primary italic">Clearly.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
                            If your business is not being chosen, it's not because you are bad. It's because people are not hearing you clearly.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/contact">
                                <Button size="lg" className="text-base rounded-full px-8">Start Your Project</Button>
                            </Link>
                            <Link href="/about">
                                <Button variant="outline" size="lg" className="text-base group rounded-full px-8">
                                    View Information
                                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Clarity is Power Section */}
            <section className="sticky top-0 min-h-screen flex flex-col justify-center py-24 px-6 bg-card z-10 shadow-2xl shadow-black/5 rounded-t-[2.5rem] mt-[-2rem] border-t border-white/10">
                <div className="container mx-auto max-w-6xl">
                    <div className="max-w-3xl">
                        <p className="text-sm font-medium text-primary tracking-wider uppercase mb-4">OUR PHILOSOPHY</p>
                        <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Clarity is Power</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                            At Enovative INC, we believe that the biggest challenge for Botswana businesses isn't the quality of their work—it's how clearly they communicate that value. We help brands articulate their value so customers trust them, understand them, and choose them.
                        </p>
                        <ul className="space-y-4">
                            {["End-to-End Strategy", "Brand Visual Systems", "Consistent Touchpoints"].map((item) => (
                                <li key={item} className="flex items-center gap-3 text-foreground font-medium">
                                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* How We Help Section */}
            <section className="sticky top-0 min-h-screen flex flex-col justify-center py-24 px-6 bg-background z-20 shadow-2xl shadow-black/5 rounded-t-[2.5rem] mt-[-2rem] border-t border-black/5 dark:border-white/10">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-16">
                        <p className="text-sm font-medium text-primary tracking-wider uppercase mb-4">OUR SERVICES</p>
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-primary">How We Help</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <ServiceCard
                            title="Brand Strategy"
                            description="We help you define who you are, what you stand for, and how to communicate it so your audience gets it instantly."
                        />
                        <ServiceCard
                            title="Visual Identity"
                            description="Logos, color systems, typography—designed to work everywhere from WhatsApp to signage, consistently and professionally."
                        />
                        <ServiceCard
                            title="Marketing Systems"
                            description="Templates, content frameworks, and brand guidelines so you can communicate confidently without starting from scratch every time."
                        />
                    </div>
                </div>
            </section>

            {/* Selected Work Preview */}
            <section className="sticky top-0 min-h-screen flex flex-col justify-center py-24 px-6 bg-card z-30 shadow-2xl shadow-black/5 rounded-t-[2.5rem] mt-[-2rem] border-t border-white/10">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <p className="text-sm font-medium text-primary tracking-wider uppercase mb-4">OUR IMPACT</p>
                            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary">Selected Work</h2>
                        </div>
                        <Link href="/work">
                            <Button variant="outline" className="group rounded-full px-6">
                                View All Work
                                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { title: "Choppies Rebrand", category: "BRAND STRATEGY & CONSISTENCY" },
                            { title: "Revival Week", category: "EVENT BRANDING" }
                        ].map((project, index) => (
                            <div key={index} className="group cursor-pointer">
                                <div className="aspect-[4/3] bg-muted rounded-xl overflow-hidden mb-6 border border-border/50 relative">
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                                </div>
                                <p className="text-xs font-medium text-primary tracking-wider uppercase mb-2">{project.category}</p>
                                <h3 className="text-2xl font-display font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="sticky top-0 min-h-screen flex flex-col justify-center py-32 px-6 bg-background z-40 shadow-2xl shadow-black/5 rounded-t-[2.5rem] mt-[-2rem] border-t border-black/5 dark:border-white/10 text-center">
                <div className="container mx-auto max-w-4xl">
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
                        Ready to define your brand?
                    </h2>
                    <p className="text-xl text-muted-foreground mb-10">
                        Let's build clarity into every part of your business—from your message to your visuals.
                    </p>
                    <Link href="/contact">
                        <Button size="lg" className="text-lg px-10 rounded-full">Start a Conversation</Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}

function ServiceCard({ title, description }: { title: string, description: string }) {
    return (
        <div className="p-8 rounded-xl bg-primary/10 hover:bg-primary/15 transition-all group border border-primary/20">
            <h3 className="text-xl font-display font-bold mb-3 text-primary">{title}</h3>
            <p className="text-muted-foreground leading-relaxed">
                {description}
            </p>
        </div>
    );
}
