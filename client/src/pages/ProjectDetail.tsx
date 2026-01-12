import { useRoute, Link } from "wouter";
import { useProjects } from "@/hooks/use-projects";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Loader2, ArrowLeft } from "lucide-react";

export default function ProjectDetail() {
  const [, params] = useRoute("/work/:id");
  const { data: projects, isLoading } = useProjects();
  
  const project = projects?.find(p => p.id === Number(params?.id));

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Project not found</h1>
        <Link href="/work" className="text-primary hover:underline">Back to Work</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navigation />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <Link href="/work" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-12 transition-colors">
            <ArrowLeft className="mr-2 w-4 h-4" /> Back to Work
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <span className="text-primary font-semibold tracking-wider uppercase mb-4 block">
                {project.category}
              </span>
              <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                {project.title}
              </h1>
              <div className="space-y-6 text-xl text-muted-foreground leading-relaxed max-w-2xl">
                {project.description.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
            
            <div className="space-y-12">
              {project.story && (
                <div className="p-8 border border-border rounded-2xl bg-card">
                  <h2 className="text-2xl font-bold mb-4">The Strategy</h2>
                  <p className="text-muted-foreground leading-relaxed">{project.story}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="md:col-span-2 rounded-2xl overflow-hidden shadow-xl">
              <img src={project.imageUrl} alt={project.title} className="w-full h-auto" />
            </div>
            {project.gallery && project.gallery.map((img, index) => (
              <div key={index} className="rounded-2xl overflow-hidden shadow-xl">
                <img src={img} alt={`${project.title} detail ${index + 1}`} className="w-full h-auto" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}