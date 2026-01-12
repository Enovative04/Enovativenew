interface SectionHeaderProps {
  title: string;
  subtitle: string;
  alignment?: "left" | "center";
}

export function SectionHeader({ title, subtitle, alignment = "left" }: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${alignment === "center" ? "text-center" : "text-left"}`}>
      <span className="text-sm font-semibold tracking-wider uppercase mb-3 block text-[#1a1a1a]">
        {subtitle}
      </span>
      <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight text-[#077d79]">
        {title}
      </h2>
      <div className={`h-1 w-20 bg-primary mt-6 ${alignment === "center" ? "mx-auto" : ""}`} />
    </div>
  );
}
