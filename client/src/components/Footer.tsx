import { Link } from "wouter";
import logo from "@assets/WhatsApp_Image_2026-01-12_at_17.40.53_1768232484262.jpeg";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-6">
            <img src={logo} alt="Enovative INC" className="h-8 w-auto grayscale brightness-200" />
            <span className="font-display font-bold text-lg">Enovative INC</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            Helping brands find clarity, build credibility, and maintain consistency in a noisy world.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold text-lg mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
            <li><Link href="/work" className="hover:text-primary transition-colors">Selected Work</Link></li>
            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-lg mb-6">Connect</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><a href="#" className="hover:text-primary transition-colors">LinkedIn</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-lg mb-6">Legal</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Enovative INC. All rights reserved.
      </div>
    </footer>
  );
}
