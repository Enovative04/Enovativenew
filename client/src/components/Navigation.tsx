import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import logo from "@assets/WhatsApp_Image_2026-01-12_at_17.40.53_1768232484262.jpeg";
import { X, ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { motion, AnimatePresence } from "framer-motion";

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/work", label: "Work" },
    { href: "/insights", label: "Insights" },
    { href: "/contact", label: "Contact" },
  ];

  const socialLinks = [
    { label: "LINKEDIN", href: "#" },
    { label: "INSTAGRAM", href: "#" },
    { label: "YOUTUBE", href: "#" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[100] px-6 py-6 flex items-center justify-between pointer-events-none">
        <Link href="/" className="flex items-center gap-3 group pointer-events-auto">
          <img 
            src={logo} 
            alt="Enovative INC" 
            className="h-10 w-auto rounded-sm invert dark:invert-0" 
          />
          <span className="font-extrabold text-xl tracking-tighter hidden sm:block">
            ENOVATIVE. — INC
          </span>
        </Link>

        <div className="flex items-center gap-4 pointer-events-auto">
          <ThemeToggle />
          <button 
            className="flex items-center gap-2 font-medium text-sm hover-teal"
            onClick={() => setIsOpen(true)}
            data-testid="button-menu-open"
          >
            Menu <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[200] bg-background flex flex-col p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-20">
              <Link href="/" className="flex items-center gap-3">
                <img 
                  src={logo} 
                  alt="Enovative INC" 
                  className="h-10 w-auto rounded-sm invert dark:invert-0" 
                />
                <span className="font-extrabold text-xl tracking-tighter">
                  ENOVATIVE. — INC
                </span>
              </Link>
              <button 
                className="font-medium text-sm hover-teal"
                onClick={() => setIsOpen(false)}
                data-testid="button-menu-close"
              >
                Close
              </button>
            </div>

            <div className="flex flex-col md:flex-row gap-20 flex-1">
              <div className="flex-1 space-y-8">
                <div className="flex gap-4">
                  {socialLinks.map((link) => (
                    <a 
                      key={link.label} 
                      href={link.href} 
                      className="text-xs font-bold tracking-widest hover-teal"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
                <p className="text-2xl md:text-3xl max-w-md font-medium leading-tight tracking-tight">
                  We work globally, think boldly, and design with intent. 
                  From brand strategy to identity systems, we collaborate with teams 
                  to create work that feels sharp, looks right, and actually says something.
                </p>
                <div className="pt-20">
                  <a href="mailto:create@enovative.inc" className="text-xl md:text-2xl font-bold border-b border-foreground hover-teal flex items-center gap-2 w-fit pb-1">
                    create@enovative.inc <ArrowUpRight className="h-6 w-6" />
                  </a>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-20 md:gap-40">
                <div className="space-y-6">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground">WHAT WE DO</span>
                  <div className="flex flex-col gap-4">
                    {links.map((link) => (
                      <Link 
                        key={link.href} 
                        href={link.href}
                        className="text-4xl md:text-6xl font-extrabold tracking-tighter hover-teal"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-6">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground">HOW WE DO IT</span>
                  <div className="flex flex-col gap-4">
                    <span className="text-4xl md:text-6xl font-extrabold tracking-tighter opacity-40">Services</span>
                    <span className="text-4xl md:text-6xl font-extrabold tracking-tighter opacity-40">Systems</span>
                    <span className="text-4xl md:text-6xl font-extrabold tracking-tighter opacity-40">Studio</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-20 flex justify-between items-end border-t border-border/40 text-[10px] font-bold tracking-widest text-muted-foreground">
              <span>LOOK LIKE YOU BELONG™</span>
              <span>ENOVATIVE — INC / BOTSWANA</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
