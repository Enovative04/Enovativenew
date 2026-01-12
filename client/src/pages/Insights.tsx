import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { usePosts } from "@/hooks/use-posts";
import { Loader2, Calendar } from "lucide-react";
import { Link } from "wouter";

export default function Insights() {
  const { data: posts, isLoading } = usePosts();

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navigation />
      
      <div className="pt-32 pb-20 px-6 bg-white border-b border-border/50">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <SectionHeader title="Insights" subtitle="Journal" />
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
            Thoughts on branding, design, and digital strategy.
          </p>
        </div>
      </div>

      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          {isLoading ? (
            <div className="flex justify-center items-center py-32">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="space-y-16">
              {posts?.map((post) => (
                <article key={post.id} className="group border-b border-border/50 pb-16 last:border-0">
                  <div className="flex items-center gap-2 text-sm text-primary font-medium mb-4">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 group-hover:text-primary transition-colors cursor-pointer">
                    <Link href={`/insights/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                  <Link href={`/insights/${post.slug}`}>
                    <span className="font-semibold text-foreground underline decoration-border hover:decoration-primary underline-offset-4 transition-all cursor-pointer">
                      Read Article
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          )}

          {!isLoading && (!posts || posts.length === 0) && (
            <div className="text-center py-24 border rounded-2xl bg-gray-50">
              <p className="text-muted-foreground">No insights published yet.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
