import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Navigation() {
    const [location] = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Work", href: "/work" },
        { label: "Insights", href: "/insights" },
        { label: "Contact", href: "/contact" },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/">
                        <div className="flex items-center gap-2 cursor-pointer">
                            <img src="/logo.png" alt="Enovative" className="w-9 h-9" />
                            <span className="font-display text-lg font-extrabold" style={{ letterSpacing: '-0.04em' }}>
                                ENOVATIVE<span className="text-primary">— INC</span>
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navItems.map((item) => (
                            <Link key={item.href} href={item.href}>
                                <span
                                    className={`text-sm font-medium transition-colors cursor-pointer ${location === item.href
                                        ? "text-primary"
                                        : "text-foreground hover:text-primary"
                                        }`}
                                >
                                    {item.label}
                                </span>
                            </Link>
                        ))}

                        {/* Theme Toggle */}
                        <ThemeToggle />
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-4">
                        <ThemeToggle />
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2"
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden pt-4 pb-2">
                        {navItems.map((item) => (
                            <Link key={item.href} href={item.href}>
                                <div
                                    className={`py-2 text-sm font-medium cursor-pointer ${location === item.href
                                        ? "text-primary"
                                        : "text-foreground hover:text-primary"
                                        }`}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item.label}
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
}
