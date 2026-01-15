import { Link } from "wouter";
import { Facebook, Instagram, Mail, Phone } from "lucide-react";

export function Footer() {
    const socialLinks = [
        {
            label: "Facebook",
            href: "https://www.facebook.com/profile.php?id=61571639099685",
            icon: Facebook
        },
        {
            label: "Instagram",
            href: "https://www.instagram.com/enovative_inc/",
            icon: Instagram
        },
    ];

    const services = [
        { label: "Brand Strategy", href: "/about" },
        { label: "Brand Identity", href: "/about" },
        { label: "Marketing Systems", href: "/about" },
    ];

    const agency = [
        { label: "About", href: "/about" },
        { label: "Work", href: "/work" },
        { label: "Insights", href: "/insights" },
    ];

    const connect = [
        { label: "LinkedIn", href: "#" },
        { label: "Instagram", href: "https://www.instagram.com/enovative_inc/" },
        { label: "YouTube", href: "#" },
    ];

    return (
        <footer className="bg-foreground text-background py-20 px-6">
            <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <h4 className="font-display font-bold text-xl mb-6">SERVICES</h4>
                        <ul className="space-y-3 text-gray-400">
                            {services.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href}>
                                        <span className="hover:text-primary transition-colors cursor-pointer">{link.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-display font-bold text-xl mb-6">AGENCY</h4>
                        <ul className="space-y-3 text-gray-400">
                            {agency.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href}>
                                        <span className="hover:text-primary transition-colors cursor-pointer">{link.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-display font-bold text-xl mb-6">CONNECT</h4>
                        <ul className="space-y-3 text-gray-400">
                            {connect.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-display font-bold text-xl mb-6">LEGAL</h4>
                        <ul className="space-y-3 text-gray-400">
                            <li className="cursor-pointer hover:text-white transition-colors">Privacy Policy</li>
                            <li className="cursor-pointer hover:text-white transition-colors">Legal Terms</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center md:text-left">
                    <p className="text-gray-500 text-sm">&copy; ENOVATIVE— INC. 2025</p>
                    <p className="text-gray-600 text-xs mt-2">LOVE LIFE. FOR HISTORY.</p>
                </div>
            </div>
        </footer>
    );
}
