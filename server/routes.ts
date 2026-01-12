import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { insertInquirySchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // === Inquiries ===
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // === Projects ===
  app.get(api.projects.list.path, async (req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  app.get(api.projects.get.path, async (req, res) => {
    const project = await storage.getProject(Number(req.params.id));
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  });

  // === Posts ===
  app.get(api.posts.list.path, async (req, res) => {
    const posts = await storage.getPosts();
    res.json(posts);
  });

  app.get(api.posts.get.path, async (req, res) => {
    const post = await storage.getPostBySlug(req.params.slug);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json(post);
  });

  // Seed data function
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const projects = await storage.getProjects();
  if (projects.length === 0) {
    console.log("Seeding database with initial content...");
    
    // Seed Projects
    await storage.createProject({
      title: "Choppies Rebrand",
      category: "Brand Strategy & Consistency",
      description: "A comprehensive audit and consistency implementation for one of Botswana's largest retail chains, ensuring instant recognition across signage and promotions.",
      imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974&auto=format&fit=crop", // Market/Store vibe
      featured: true
    });
    
    await storage.createProject({
      title: "Revival Week",
      category: "Event Branding",
      description: "Transforming a church event's visual communication from cluttered flyers to a clean, impactful identity that communicates theme, time, and venue clearly.",
      imageUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop", // Stage/Event vibe
      featured: true
    });

    await storage.createProject({
      title: "Mogoditshane Catering",
      category: "SME Identity System",
      description: "Replacing screenshot collages with a professional menu design and digital presence to build trust and justify premium pricing.",
      imageUrl: "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=2070&auto=format&fit=crop", // Food/Catering vibe
      featured: false
    });

    // Seed Posts
    await storage.createPost({
      title: "Why your flyer isn't working",
      slug: "why-your-flyer-isnt-working",
      excerpt: "If your poster has 7 fonts and paragraphs of text, people stop reading. Here is how to fix it.",
      content: `
        <h2>The 5-Second Rule</h2>
        <p>In Botswana, potential customers give your flyer about 5 seconds of attention. If they can't tell what you do, where you are, and how to contact you in that time, you've lost them.</p>
        
        <h3>Common Mistakes</h3>
        <ul>
          <li><strong>Too much text:</strong> Don't write a novel. Get to the point.</li>
          <li><strong>Font overload:</strong> Stick to 2 fonts max. One for headings, one for body.</li>
          <li><strong>Low-quality images:</strong> Pixelated photos kill trust immediately.</li>
        </ul>

        <h3>The Fix</h3>
        <p>Focus on hierarchy: Theme -> Speaker -> Time -> Venue -> Contact. Keep it simple, keep it clear.</p>
      `,
      date: "October 12, 2025"
    });

    await storage.createPost({
      title: "Branding is Business Infrastructure",
      slug: "branding-is-infrastructure",
      excerpt: "Stop treating design as decoration. It's how customers decide if you are serious.",
      content: `
        <h2>Trust is Visual</h2>
        <p>Your visuals are your shopfront—even when you're not there. If your invoice looks messy, clients negotiate harder. If your signage is faded, people assume your service is tired.</p>

        <p>At Enovative INC, we believe branding is infrastructure. It supports your pricing, it supports your sales, and it builds the trust necessary for growth.</p>
      `,
      date: "November 05, 2025"
    });
  }
}
