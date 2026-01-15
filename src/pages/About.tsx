import { SectionHeader } from "@/components/SectionHeader";
import { CheckCircle2 } from "lucide-react";

export default function About() {
    return (
        <div className="w-full relative">
            {/* Hero Section */}
            <section className="sticky top-0 min-h-screen flex flex-col justify-center pt-32 pb-20 px-6 bg-background z-0">
                <div className="container mx-auto max-w-4xl text-center">
                    <p className="text-sm font-medium text-primary tracking-wider uppercase mb-6">OUR STORY</p>
                    <h1 className="text-5xl md:text-7xl font-display font-bold mb-8">
                        Built on Purpose.
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                        Enovative INC was founded on a simple belief: that clarity is the most valuable asset a business can have. We exist to help brands articulate that value and connect with their audience.
                    </p>
                </div>
            </section>

            {/* The Enovative Way */}
            <section className="sticky top-0 min-h-screen flex flex-col justify-center py-24 px-6 bg-card z-10 shadow-2xl shadow-black/5 rounded-t-[2.5rem] mt-[-2rem] border-t border-white/10">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Image */}
                        <div className="relative order-2 lg:order-1">
                            <div className="aspect-[4/3] rounded-2xl bg-muted overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop"
                                    alt="Modern office space"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        {/* Content */}
                        <div className="order-1 lg:order-2">
                            <p className="text-sm font-medium text-primary tracking-wider uppercase mb-4">OUR APPROACH</p>
                            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 text-primary">The Enovative Way</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                                We don't believe in fluff. Every pixel, every word, and every strategy we deploy has a specific purpose. We combine rigorous strategic thinking with high-level aesthetics to create brands that don't just look good—they work.
                            </p>

                            <div className="space-y-6">
                                <ValueItem
                                    title="Clarity"
                                    description="Removing the noise to reveal the essence."
                                />
                                <ValueItem
                                    title="Credibility"
                                    description="Design that commands trust instantly."
                                />
                                <ValueItem
                                    title="Consistency"
                                    description="A unified voice across every touchpoint."
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="sticky top-0 min-h-screen flex flex-col justify-center py-24 px-6 bg-background z-20 shadow-2xl shadow-black/5 rounded-t-[2.5rem] mt-[-2rem] border-t border-black/5 dark:border-white/10">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-16">
                        <p className="text-sm font-medium text-primary tracking-wider uppercase mb-4">WHAT DRIVES US</p>
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-primary">Our Values</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <ValueCard
                            title="Excellence"
                            description="We don't settle for 'good enough.' Every project is an opportunity to set a new standard for ourselves and our clients."
                        />
                        <ValueCard
                            title="Integrity"
                            description="We are transparent, honest, and committed to doing what's right for our clients—even when it's not the easiest path."
                        />
                        <ValueCard
                            title="Innovation"
                            description="We constantly explore new technologies and strategies to keep our clients ahead of the curve."
                        />
                    </div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className="sticky top-0 min-h-screen flex flex-col justify-center py-32 px-6 bg-card z-30 shadow-2xl shadow-black/5 rounded-t-[2.5rem] mt-[-2rem] border-t border-white/10 text-center">
                <div className="container mx-auto max-w-3xl">
                    <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
                        create@enovative.inc <span className="text-primary">↗</span>
                    </h2>
                    <div className="text-lg text-muted-foreground space-y-1">
                        <p>Plot 54308, iTowers</p>
                        <p>CBD, Gaborone</p>
                        <p>Botswana</p>
                    </div>
                </div>
            </section>
        </div>
    );
}

function ValueItem({ title, description }: { title: string, description: string }) {
    return (
        <div className="flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div>
                <h4 className="font-bold text-lg mb-1">{title}</h4>
                <p className="text-muted-foreground">{description}</p>
            </div>
        </div>
    );
}

function ValueCard({ title, description }: { title: string, description: string }) {
    return (
        <div className="p-8 rounded-xl bg-background border border-border hover:border-primary/50 transition-all">
            <h3 className="text-2xl font-display font-bold mb-4">{title}</h3>
            <p className="text-muted-foreground leading-relaxed">
                {description}
            </p>
        </div>
    );
}
