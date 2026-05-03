import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Lock, ShieldCheck, Download } from "lucide-react";

export function CTA() {
  return (
    <section className="py-32 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-primary/5"></div>
      <div className="hero-glow opacity-50 top-1/2 -translate-y-1/2" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto bg-card rounded-[2.5rem] p-1 text-center shadow-2xl relative overflow-hidden cta-border"
        >
          <div className="bg-card/95 backdrop-blur-xl rounded-[2.4rem] p-8 md:p-16 lg:p-20 relative h-full flex flex-col items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none"></div>
            
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-widest mb-8 relative z-10">
              Limited Time Offer
            </div>

            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter relative z-10 max-w-3xl leading-[1.1]">
              Stop organizing. <br />
              <span className="text-gradient">Start executing.</span>
            </h2>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto relative z-10 font-medium">
              Join 423 people who bought this week and finally got their systems under control.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-xl mx-auto relative z-10 mb-10">
              <Button size="lg" className="w-full sm:w-1/2 h-16 text-lg rounded-2xl glow-effect bg-primary text-primary-foreground hover:bg-primary/90 font-bold shadow-lg">
                Get Bundle $99
              </Button>
              <Button size="lg" variant="ghost" className="w-full sm:w-1/2 h-16 text-lg rounded-2xl border-2 border-border hover:bg-muted font-bold transition-all">
                Browse Templates
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 text-sm text-muted-foreground font-medium relative z-10 border-t border-border/50 pt-8 mt-4 w-full">
              <div className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-secondary" />
                <span>Secure checkout</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-secondary" />
                <span>30-day guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <Download className="w-5 h-5 text-secondary" />
                <span>Instant access</span>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Email Capture for Freebie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-md mx-auto mt-24 text-center glass-panel p-8 rounded-3xl"
        >
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
             <span className="text-xl">🎁</span>
          </div>
          <h3 className="font-bold text-2xl mb-2">Not ready to buy?</h3>
          <p className="text-muted-foreground mb-6">Join 45,000+ subscribers and get a free mini-dashboard template.</p>
          
          <form className="flex flex-col gap-3 relative" onSubmit={(e) => e.preventDefault()}>
            <div className="relative group">
              <div className="absolute inset-0 rounded-xl bg-primary/20 blur-md opacity-0 group-focus-within:opacity-100 transition-opacity duration-300"></div>
              <Input 
                type="email" 
                placeholder="Enter your email address" 
                className="relative rounded-xl h-14 bg-background border-border/50 focus-visible:ring-primary/50 transition-all text-base px-4 w-full"
                required
              />
            </div>
            <Button type="submit" className="rounded-xl h-14 w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold text-base shadow-md">
              Get Free Template
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
