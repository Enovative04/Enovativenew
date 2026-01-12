import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { useProjects } from "@/hooks/use-projects";
import { Loader2 } from "lucide-react";
import { Link } from "wouter";

export default function Work() {
  const { data: projects, isLoading } = useProjects();

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navigation />
      
      <div className="pt-32 pb-20 px-6 bg-white dark:bg-card border-b border-border/50">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <SectionHeader title="Selected Work" subtitle="Our Portfolio" />
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
            A curated selection of projects where strategy, design, and technology converge to create impact.
          </p>
        </div>
      </div>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          {isLoading ? (
            <div className="flex justify-center items-center py-32">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
              {projects?.map((project) => (
                <Link key={project.id} href={`/work/${project.id}`} className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-xl aspect-[4/3] mb-8 shadow-sm group-hover:shadow-xl transition-all duration-300">
                     {/* Unsplash image placeholder logic if empty */}
                    <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                    <img 
                      src={project.imageUrl || `https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1200`} 
                      alt={project.title} 
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="text-primary font-medium text-sm tracking-wider uppercase">
                      {project.category}
                    </span>
                    <h3 className="text-3xl font-display font-bold group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mt-2 line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
          
          {!isLoading && (!projects || projects.length === 0) && (
            <div className="text-center py-24 border rounded-2xl bg-gray-50">
              <p className="text-muted-foreground">No projects found. Check back soon.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
