import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Lock, ShieldCheck, Download } from "lucide-react";
import { MagneticButton } from "@/components/landing/MagneticButton";

export function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* AI-generated video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <source src="/videos/section_bg_glass.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, hsl(var(--background)/0.92) 0%, hsl(var(--background)/0.75) 50%, hsl(var(--background)/0.92) 100%)",
          zIndex: 1,
        }}
      />

      <div className="container mx-auto px-4 md:px-6 relative" style={{ zIndex: 10 }}>
        {/* Main CTA card with animated border */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto rounded-3xl p-px cta-border shadow-2xl"
        >
          <div className="bg-card/90 backdrop-blur-xl rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/8 to-secondary/5 pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold uppercase tracking-widest mb-6"
            >
              423 people bought this week
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-3xl md:text-5xl font-black tracking-tighter mb-6 relative z-10"
            >
              Stop organizing.{" "}
              <br className="hidden md:block" />
              <span className="text-gradient">Start executing.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto relative z-10"
            >
              Join 10,000+ top performers who use Flowkit to manage their life, track their
              habits, and do their best work.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10"
            >
              <MagneticButton strength={26} radius={100}>
                <Button
                  size="lg"
                  className="w-full sm:w-auto h-14 px-10 text-lg rounded-full glow-effect bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
                >
                  Get The Bundle — $99
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </MagneticButton>
              <MagneticButton strength={14}>
                <Button
                  size="lg"
                  variant="ghost"
                  className="w-full sm:w-auto h-14 px-8 text-base rounded-full hover:bg-muted/60"
                  onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Browse Templates
                </Button>
              </MagneticButton>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground relative z-10"
            >
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-primary" />
                <span>Secure checkout</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>30-day guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <Download className="w-4 h-4 text-primary" />
                <span>Instant access</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Email capture */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-md mx-auto mt-20 text-center"
        >
          <h3 className="font-semibold text-lg mb-2">Not ready to buy?</h3>
          <p className="text-muted-foreground text-sm mb-6">
            Join our newsletter and get a free mini-dashboard template.
          </p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <Input
              type="email"
              placeholder="Enter your email"
              className="rounded-full h-12 bg-background/60 focus-visible:ring-primary/70 transition-all border-border/50 focus-visible:shadow-[0_0_20px_hsl(var(--primary)/0.3)]"
            />
            <Button
              type="submit"
              className="rounded-full h-12 px-6 bg-secondary text-secondary-foreground hover:bg-secondary/90 shrink-0"
            >
              Subscribe
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
