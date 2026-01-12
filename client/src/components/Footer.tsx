import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border/40 py-20 px-6">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Contact section */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
          <div className="flex-1"></div>
          <div className="flex-1 space-y-8">
            <a 
              href="mailto:create@enovative.inc" 
              className="text-2xl md:text-3xl font-extrabold tracking-tighter no-hover-teal hover:text-primary flex items-center gap-2 w-fit border-b border-foreground/10 pb-2 transition-all"
            >
              create@enovative.inc <ArrowUpRight className="h-6 w-6" />
            </a>
            
            <div className="space-y-1 text-sm md:text-base font-medium leading-relaxed no-hover-teal">
              <p>Plot 54368, iTowers</p>
              <p>CBD, Gaborone</p>
              <p>Botswana</p>
            </div>
          </div>
        </div>

        {/* Links section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-20 border-t border-border/40">
          <div className="space-y-4">
            <span className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">Services</span>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-bold tracking-tight no-hover-teal">Brand Strategy</span>
              <span className="text-sm font-bold tracking-tight no-hover-teal">Brand Identity</span>
              <span className="text-sm font-bold tracking-tight no-hover-teal">Marketing Systems</span>
            </div>
          </div>

          <div className="space-y-4">
            <span className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">Agency</span>
            <div className="flex flex-col gap-2">
              <Link href="/about" className="text-sm font-bold tracking-tight hover:text-primary transition-colors">About</Link>
              <Link href="/work" className="text-sm font-bold tracking-tight hover:text-primary transition-colors">Work</Link>
              <Link href="/insights" className="text-sm font-bold tracking-tight hover:text-primary transition-colors">Insights</Link>
            </div>
          </div>

          <div className="space-y-4">
            <span className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">Connect</span>
            <div className="flex flex-col gap-2">
              <a href="#" className="text-sm font-bold tracking-tight hover:text-primary transition-colors">LinkedIn</a>
              <a href="#" className="text-sm font-bold tracking-tight hover:text-primary transition-colors">Instagram</a>
              <a href="#" className="text-sm font-bold tracking-tight hover:text-primary transition-colors">YouTube</a>
            </div>
          </div>

          <div className="space-y-4">
            <span className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">Legal</span>
            <div className="flex flex-col gap-2 text-xs text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Legal Terms</a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex justify-between items-center text-[10px] font-bold tracking-widest text-muted-foreground pt-10 border-t border-border/20">
          <span>© ENOVATIVE — INC. {new Date().getFullYear()}</span>
          <span className="hidden md:block">LOOK LIKE YOU BELONG™</span>
        </div>
      </div>
    </footer>
  );
}
