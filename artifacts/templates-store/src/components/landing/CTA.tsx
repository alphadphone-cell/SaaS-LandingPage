import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5"></div>
      <div className="hero-glow opacity-50 top-1/2 -translate-y-1/2" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto bg-card border border-primary/20 rounded-3xl p-8 md:p-16 text-center shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none"></div>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight relative z-10">
            Stop organizing. <br className="hidden md:block" />
            Start executing.
          </h2>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto relative z-10">
            Join 10,000+ top performers who use Flowkit to manage their life, track their habits, and do their best work.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto relative z-10">
            <Button size="lg" className="w-full h-14 text-lg rounded-full glow-effect bg-primary text-primary-foreground hover:bg-primary/90">
              Get The Bundle Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </motion.div>
        
        {/* Email Capture for Freebie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-md mx-auto mt-20 text-center"
        >
          <h3 className="font-semibold text-lg mb-2">Not ready to buy?</h3>
          <p className="text-muted-foreground text-sm mb-6">Join our newsletter and get a free mini-dashboard template.</p>
          
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <Input 
              type="email" 
              placeholder="Enter your email" 
              className="rounded-full h-12 bg-background/50 focus-visible:ring-primary/50 transition-all border-border/50"
            />
            <Button type="submit" className="rounded-full h-12 px-6 bg-secondary text-secondary-foreground hover:bg-secondary/90">
              Subscribe
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}