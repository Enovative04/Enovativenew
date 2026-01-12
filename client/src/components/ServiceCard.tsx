import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
}

export function ServiceCard({ title, description, icon, href }: ServiceCardProps) {
  return (
    <Link href={href} className="group block h-full">
      <div className="h-full bg-white p-8 rounded-xl border border-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
        <div className="text-primary mb-6 p-3 bg-accent/20 w-fit rounded-lg group-hover:bg-primary group-hover:text-white transition-colors duration-300">
          {icon}
        </div>
        <h3 className="text-2xl font-display font-semibold mb-4 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-6">
          {description}
        </p>
        <div className="flex items-center text-sm font-semibold text-primary group-hover:translate-x-2 transition-transform duration-300">
          Learn More <ArrowRight className="ml-2 w-4 h-4" />
        </div>
      </div>
    </Link>
  );
}
