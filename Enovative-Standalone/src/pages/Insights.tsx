import { Link, useRoute } from "wouter";
import { Calendar, ArrowLeft, ArrowRight } from "lucide-react";

// Mock Data - Botswana Marketing Content
const MOCK_POSTS = [
    {
        id: 1,
        slug: "why-botswana-businesses-lose-customers",
        title: "Why Botswana Businesses Are Losing Customers (And It's Not What You Think)",
        date: "January 10, 2026",
        excerpt: "Many businesses in Botswana are not failing because the product is bad—they're failing because customers don't understand them, don't trust them, and don't see them as credible.",
        content: `
      <p>If your business is not being chosen, it's not because you are bad. It's because people are not hearing you clearly.</p>
      
      <h3>The Real Problem</h3>
      <p>In Botswana, we see it every day: talented caterers losing clients to competitors with weaker menus. Construction companies being passed over despite years of experience. Salons struggling to charge fair prices because their branding looks "informal."</p>
      
      <p>The issue isn't the quality of work. It's clarity.</p>
      
      <h3>What Customers Actually See</h3>
      <p>When a potential customer lands on your Instagram page, sees your flyer, or receives your quotation, they make a decision in seconds. They're asking:</p>
      <ul>
        <li>Do I understand what this business does?</li>
        <li>Do they look serious and professional?</li>
        <li>Can I trust them with my money?</li>
      </ul>
      
      <p>If your visuals are inconsistent, your message is unclear, or your presentation looks rushed, the answer to all three questions is "no."</p>
      
      <h3>The Fix</h3>
      <p>Clarity is not about being fancy. It's about being understood. It's about making sure that when someone sees your brand, they immediately know:</p>
      <ul>
        <li>What you do</li>
        <li>Why you're credible</li>
        <li>How to work with you</li>
      </ul>
      
      <p>This is what we mean by "Be Heard Clearly." It's not decoration—it's business infrastructure.</p>
    `
    },
    {
        id: 2,
        slug: "flyer-mistakes-botswana-churches-smees",
        title: "The 5 Flyer Mistakes Costing Botswana Churches and SMEs Money",
        date: "December 28, 2025",
        excerpt: "If your flyer needs 30 seconds to understand, it's losing you money. Here's how to fix it.",
        content: `
      <p>Every week, we see the same mistakes repeated across Botswana—from church event posters to SME promotions. These mistakes don't just look bad. They cost you customers.</p>
      
      <h3>Mistake #1: Too Much Text</h3>
      <p>Your flyer is not a novel. If someone has to read paragraphs to understand your message, they won't. Keep it to one headline, one key message, and one call-to-action.</p>
      
      <h3>Mistake #2: No Visual Hierarchy</h3>
      <p>Everything can't be important. Your title should be the biggest. Your date and location should be easy to find. Your contact info should be clear. Use size, color, and spacing to guide the eye.</p>
      
      <h3>Mistake #3: Inconsistent Fonts</h3>
      <p>If your poster has 7 different fonts, people stop reading. Stick to 2 fonts maximum: one for headlines, one for body text.</p>
      
      <h3>Mistake #4: Low-Quality Images</h3>
      <p>Blurry photos or stretched logos make you look unprofessional. If you don't have good images, use solid colors and clean typography instead.</p>
      
      <h3>Mistake #5: No Clear Next Step</h3>
      <p>What do you want people to do? Call? WhatsApp? Visit? Make it obvious. One action, one contact method, clearly visible.</p>
      
      <h3>The Standard</h3>
      <p>A good flyer should pass the 5-second test: Can someone understand your message in 5 seconds? If not, simplify.</p>
    `
    },
    {
        id: 3,
        slug: "branding-is-not-decoration",
        title: "Branding Is Not Decoration—It's Business Infrastructure",
        date: "December 15, 2025",
        excerpt: "Why professional branding is as essential as having a business license or a bank account.",
        content: `
      <p>In Botswana, many founders treat branding as a "nice-to-have"—something you do after you've made money. But here's the truth: branding is how you make money.</p>
      
      <h3>What Branding Actually Is</h3>
      <p>Branding is not your logo. It's not your colors. It's not your Instagram aesthetic.</p>
      
      <p>Branding is how customers decide you're serious. It's your shopfront—even when you're not there. It's the reason people choose you over someone cheaper.</p>
      
      <h3>The Botswana Reality</h3>
      <p>In Botswana, trust is built visually. People judge professionalism fast—by your signage, your quotation layout, your WhatsApp profile picture, your flyer design.</p>
      
      <p>If your brand looks informal, customers assume your service is informal. If your visuals are inconsistent, they assume you're disorganized. If your message is unclear, they assume you don't know what you're doing.</p>
      
      <h3>The ROI of Clarity</h3>
      <p>When your brand is clear and consistent:</p>
      <ul>
        <li>Customers understand what you do in 5 seconds</li>
        <li>You look serious (not like a "side hustle")</li>
        <li>Your pricing feels justified</li>
        <li>You reduce price-fighting because you increase trust</li>
        <li>Your message matches your quality</li>
      </ul>
      
      <p>This is not about being "pretty." It's about being chosen.</p>
      
      <h3>Start Here</h3>
      <p>If you're not ready for a full rebrand, start with consistency. Use the same logo everywhere. Use the same colors. Use the same fonts. Make your business recognizable.</p>
      
      <p>Clarity compounds. Every time someone sees your brand and understands it, you build trust. Every time they see it and get confused, you lose ground.</p>
    `
    }
];

export default function Insights() {
    const [match, params] = useRoute("/insights/:slug");
    const slug = match ? params.slug : null;

    if (slug) {
        const post = MOCK_POSTS.find(p => p.slug === slug);
        return <ArticleDetail post={post} />;
    }

    return <InsightsList />;
}

function ArticleDetail({ post }: { post: any }) {
    if (!post) {
        return (
            <div className="pt-32 pb-20 px-6 text-center">
                <h2 className="text-2xl font-bold mb-4">Article Not Found</h2>
                <Link href="/insights">
                    <span className="text-primary hover:underline cursor-pointer">Return to Insights</span>
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-20 px-6 animate-in fade-in duration-500">
            <div className="max-w-3xl mx-auto">
                <Link href="/insights">
                    <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group">
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Back to Insights
                    </button>
                </Link>

                <article>
                    <div className="flex items-center gap-2 text-sm text-primary font-medium mb-6">
                        <Calendar className="w-4 h-4" />
                        {post.date}
                    </div>
                    <h1 className="text-3xl md:text-5xl font-display font-bold mb-8 leading-tight text-foreground">
                        {post.title}
                    </h1>

                    <div
                        className="prose prose-lg prose-gray max-w-none 
              prose-headings:font-display prose-headings:font-bold prose-headings:text-foreground
              prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:mb-6
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-strong:text-foreground
              prose-ul:text-muted-foreground prose-li:mb-2"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />
                </article>
            </div>
        </div>
    );
}

function InsightsList() {
    return (
        <div className="pt-32 pb-20 px-6">
            <div className="max-w-4xl mx-auto">
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mb-16">
                    <p className="text-sm font-medium text-primary tracking-wider uppercase mb-4">JOURNAL</p>
                    <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">Insights</h1>
                    <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                        Thoughts on branding, clarity, and building businesses that customers understand and trust.
                    </p>
                </div>

                <div className="space-y-16">
                    {MOCK_POSTS.map((post, index) => (
                        <article
                            key={post.id}
                            className="group border-b border-border/50 pb-16 last:border-0 animate-in fade-in slide-in-from-bottom-4"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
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
                                <span className="inline-flex items-center gap-2 font-semibold text-foreground underline decoration-border hover:decoration-primary underline-offset-4 transition-all cursor-pointer group/link">
                                    Read Article
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                                </span>
                            </Link>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
}
