import { Layers, Twitter, Github, Linkedin } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-border/20 bg-muted/10 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-5">
            <Link href="/" className="flex items-center gap-3 group mb-6 inline-flex">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                <Layers className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-display font-black text-2xl tracking-tight">
                Flowkit
              </span>
            </Link>
            <p className="text-muted-foreground max-w-sm mb-8 text-lg">
              Digital systems and templates for creators, solopreneurs, and knowledge workers who are obsessive about their productivity.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div className="md:col-span-2 md:col-start-7">
            <h4 className="font-bold text-foreground mb-6 uppercase tracking-wider text-sm">Products</h4>
            <ul className="space-y-4 text-muted-foreground font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">Notion Life OS</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Habit Tracker Pro</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Focus Dashboard</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Mood Journal</a></li>
              <li><a href="#" className="text-primary font-bold hover:text-primary/80 transition-colors">The Master Bundle</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="font-bold text-foreground mb-6 uppercase tracking-wider text-sm">Company</h4>
            <ul className="space-y-4 text-muted-foreground font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog & Guides</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Affiliates</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact Support</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-bold text-foreground mb-6 uppercase tracking-wider text-sm">Legal</h4>
            <ul className="space-y-4 text-muted-foreground font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Refund Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">License info</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm font-medium text-muted-foreground">© {new Date().getFullYear()} Flowkit. Designed with obsession.</p>
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground bg-background px-4 py-2 rounded-full border border-border">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
