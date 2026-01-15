import { Link } from "wouter";
import { useState } from "react";
import { PROJECTS } from "./WorkDetail";

export default function Work() {
    const [activeFilter, setActiveFilter] = useState<string>("All");

    const categories = ["All", "Brand Strategy & Consistency", "Event Branding", "SME Identity System", "Visual Identity"];

    const filteredProjects = activeFilter === "All"
        ? PROJECTS
        : PROJECTS.filter(p => p.category === activeFilter);

    return (
        <div className="pt-32 pb-20 px-6">
            <div className="max-w-6xl mx-auto">
                <div className="mb-16">
                    <p className="text-sm font-medium text-primary tracking-wider uppercase mb-4">OUR PORTFOLIO</p>
                    <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">Selected Work</h1>
                    <p className="text-xl text-muted-foreground max-w-2xl">
                        A curated selection of projects where strategy, design, and technology converge to create impact.
                    </p>
                </div>

                {/* Filter Buttons */}
                <div className="mb-12 flex flex-wrap gap-3">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveFilter(category)}
                            className={`px-4 py-2 rounded-full border transition-all text-sm font-medium ${activeFilter === category
                                    ? "border-primary bg-primary text-white"
                                    : "border-border hover:border-primary hover:text-primary"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {filteredProjects.map((project, index) => (
                        <Link key={index} href={`/work/${project.slug}`}>
                            <div className="group cursor-pointer">
                                <div className="aspect-[4/3] bg-muted rounded-xl overflow-hidden mb-6 border border-border/50 relative">
                                    <img
                                        src={project.images[0]}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                                </div>
                                <p className="text-xs font-medium text-primary tracking-wider uppercase mb-2">{project.category}</p>
                                <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                                <p className="text-muted-foreground">{project.description}</p>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* No Results */}
                {filteredProjects.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-muted-foreground text-lg">No projects found in this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
