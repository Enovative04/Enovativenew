interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    className?: string;
    centered?: boolean;
}

export function SectionHeader({ title, subtitle, className = "", centered = false }: SectionHeaderProps) {
    return (
        <div className={`mb-12 ${centered ? "text-center" : ""} ${className}`}>
            {subtitle && (
                <span className="text-primary font-semibold tracking-wider text-sm uppercase mb-3 block">
                    {subtitle}
                </span>
            )}
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground leading-tight">
                {title}
            </h2>
            <div className={`h-1 w-20 bg-primary mt-6 rounded-full ${centered ? "mx-auto" : ""}`} />
        </div>
    );
}
