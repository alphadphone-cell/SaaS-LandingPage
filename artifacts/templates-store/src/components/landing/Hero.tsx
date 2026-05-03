import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-12 overflow-hidden">
      <div className="hero-glow" />
      <div className="hero-glow-secondary" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8"
          >
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            Flowkit v2.0 is now live
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight"
          >
            The ultimate system for <br className="hidden md:block" />
            <span className="text-gradient">obsessive creators.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Stop building from scratch. Get access to the exact Notion templates, Google Sheets trackers, and dashboards used by top-performing solopreneurs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-base rounded-full glow-effect bg-primary text-primary-foreground hover:bg-primary/90 transition-all">
              Explore Templates
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-base rounded-full border-border/50 hover:bg-muted/50 transition-all glass-panel">
              View Bundle Pricing
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-secondary" />
              <span>Instant access</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-secondary" />
              <span>Lifetime updates</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-secondary" />
              <span>10,000+ creators</span>
            </div>
          </motion.div>
        </div>

        {/* Dashboard Mockup Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-20 mx-auto max-w-5xl rounded-2xl overflow-hidden glass-panel p-2 shadow-2xl relative"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background pointer-events-none z-10 translate-y-1/2"></div>
          <div className="rounded-xl overflow-hidden bg-card border border-border/50 shadow-inner">
            <div className="h-8 bg-muted/30 border-b border-border/50 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="aspect-video relative bg-card p-6 flex flex-col gap-4">
              {/* Abstract Dashboard UI */}
              <div className="flex items-center justify-between mb-4">
                <div className="h-6 w-48 bg-muted rounded-md animate-pulse"></div>
                <div className="h-8 w-24 bg-primary/20 rounded-full"></div>
              </div>
              <div className="grid grid-cols-3 gap-4 mb-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-24 bg-muted/50 rounded-lg p-4 flex flex-col justify-between">
                    <div className="h-4 w-1/2 bg-muted rounded"></div>
                    <div className="h-8 w-3/4 bg-foreground/10 rounded"></div>
                  </div>
                ))}
              </div>
              <div className="flex gap-4 flex-1">
                <div className="w-2/3 bg-muted/30 rounded-lg p-4">
                  <div className="h-4 w-1/3 bg-muted rounded mb-4"></div>
                  <div className="space-y-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="h-10 bg-background rounded-md flex items-center px-3 gap-3 border border-border/50">
                        <div className="w-4 h-4 rounded-sm bg-primary/20"></div>
                        <div className="h-3 w-1/2 bg-muted rounded"></div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="w-1/3 bg-muted/30 rounded-lg p-4 flex flex-col gap-4">
                   <div className="h-32 bg-background rounded-md border border-border/50 p-4">
                      <div className="w-16 h-16 rounded-full border-4 border-primary mx-auto mb-2"></div>
                      <div className="h-3 w-20 bg-muted rounded mx-auto"></div>
                   </div>
                   <div className="flex-1 bg-background rounded-md border border-border/50"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}