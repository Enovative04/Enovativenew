import { Link, useRoute } from "wouter";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

// Project data with images
const PROJECTS = [
    {
        slug: "choppies-rebrand",
        title: "Choppies Rebrand",
        category: "Brand Strategy & Consistency",
        description: "A comprehensive audit and consistency implementation for one of Botswana's largest retail chains, ensuring instant recognition across signage and promotions.",
        challenge: "Choppies needed to modernize their brand while maintaining recognition across 200+ locations. Inconsistent signage and promotional materials were diluting brand equity.",
        solution: "We conducted a full brand audit, created a comprehensive style guide, and implemented a phased rollout system ensuring consistency across all touchpoints.",
        results: [
            "40% increase in brand recognition",
            "Unified visual identity across all locations",
            "Streamlined promotional material production"
        ],
        images: [
            "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1400&q=80",
            "https://images.unsplash.com/photo-1534723328310-e82dad3ee43f?w=1400&q=80",
            "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=80"
        ]
    },
    {
        slug: "revival-week",
        title: "Revival Week",
        category: "Event Branding",
        description: "Transforming a church event's visual communication from informal flyers to a clear, impactful identity that communicates theme, time, and venue clearly.",
        challenge: "The annual Revival Week event had powerful messaging but weak visual communication. Flyers were inconsistent, unclear, and failed to convey the event's significance.",
        solution: "We created a cohesive event brand system with clear hierarchy, consistent templates, and a memorable visual identity that elevated the event's professionalism.",
        results: [
            "60% increase in event attendance",
            "Clear, professional communication materials",
            "Reusable template system for future events"
        ],
        images: [
            "https://images.unsplash.com/photo-1438032005730-c779502df39b?w=1400&q=80",
            "https://images.unsplash.com/photo-1519491050282-cf00c82424b4?w=1400&q=80",
            "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1400&q=80"
        ]
    },
    {
        slug: "mogoditshane-catering",
        title: "Mogoditshane Catering",
        category: "SME Identity System",
        description: "Redesigning a successful catering business with a professional menu, design and digital presence to build trust and justify premium pricing.",
        challenge: "Despite excellent food quality, the business struggled with pricing perception due to informal branding. Customers hesitated to book for premium events.",
        solution: "We developed a complete brand identity including professional photography, menu design, and digital presence that reflected the quality of their service.",
        results: [
            "35% increase in average order value",
            "Booked for 3 high-profile corporate events",
            "Professional brand presence across all platforms"
        ],
        images: [
            "https://images.unsplash.com/photo-1555244162-803834f70033?w=1400&q=80",
            "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80",
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1400&q=80"
        ]
    },
    {
        slug: "botswana-mark",
        title: "Botswana Mark",
        category: "Visual Identity",
        description: "From idea to launch - building a complete brand identity for a new Botswana-based business.",
        challenge: "A startup needed to establish credibility and stand out in a competitive market with limited budget and tight timeline.",
        solution: "We created a distinctive visual identity system with logo, color palette, typography, and brand guidelines that could scale with the business.",
        results: [
            "Successful market launch",
            "Strong brand recognition in target market",
            "Scalable identity system for growth"
        ],
        images: [
            "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1400&q=80",
            "https://images.unsplash.com/photo-1558655146-d09347e92766?w=1400&q=80",
            "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1400&q=80"
        ]
    }
];

export default function WorkDetail() {
    const [match, params] = useRoute("/work/:slug");
    const slug = params?.slug;

    const project = PROJECTS.find(p => p.slug === slug);

    if (!project) {
        return (
            <div className="pt-32 pb-20 px-6 text-center">
                <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
                <Link href="/work">
                    <Button variant="outline">Back to Work</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="w-full">
            {/* Back Button */}
            <div className="fixed top-24 left-6 z-50">
                <Link href="/work">
                    <button className="flex items-center gap-2 px-4 py-2 bg-background/80 backdrop-blur-md border border-border rounded-full hover:bg-muted transition-colors group">
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        <span className="text-sm font-medium">Back to Work</span>
                    </button>
                </Link>
            </div>

            {/* Hero with Scroll Animation */}
            <ContainerScroll
                titleComponent={
                    <div className="space-y-4">
                        <p className="text-sm font-medium text-primary tracking-wider uppercase">
                            {project.category}
                        </p>
                        <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground">
                            {project.title}
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            {project.description}
                        </p>
                    </div>
                }
            >
                <img
                    src={project.images[0]}
                    alt={project.title}
                    className="mx-auto rounded-2xl object-cover h-full w-full object-center"
                />
            </ContainerScroll>

            {/* Additional Project Images */}
            {project.images.slice(1).map((image, index) => (
                <div key={index} className="py-20 px-6">
                    <div className="max-w-5xl mx-auto">
                        <img
                            src={image}
                            alt={`${project.title} - Image ${index + 2}`}
                            className="w-full h-[500px] object-cover rounded-2xl shadow-xl"
                        />
                    </div>
                </div>
            ))}

            {/* Project Details */}
            <section className="py-32 px-6 bg-card">
                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        <div>
                            <h3 className="text-2xl font-display font-bold mb-4">The Challenge</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {project.challenge}
                            </p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-display font-bold mb-4">Our Solution</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {project.solution}
                            </p>
                        </div>
                    </div>

                    <div className="mt-16">
                        <h3 className="text-2xl font-display font-bold mb-6">Results</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {project.results.map((result, index) => (
                                <div key={index} className="flex items-start gap-3 p-6 rounded-xl bg-background border border-border">
                                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                                    <p className="text-foreground">{result}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-32 px-6 text-center">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                        Ready to transform your brand?
                    </h2>
                    <p className="text-xl text-muted-foreground mb-10">
                        Let's create clarity and impact for your business.
                    </p>
                    <Link href="/contact">
                        <Button size="lg" className="text-lg px-10">Start a Project</Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}

export { PROJECTS };
