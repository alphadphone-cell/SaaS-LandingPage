import { motion } from "framer-motion";
import { Zap, Shield, Sparkles, RefreshCcw, Smartphone, Code } from "lucide-react";

const features = [
  {
    title: "Instant Setup",
    description: "Duplicate the templates to your workspace in one click. No complex APIs required.",
    icon: <Zap className="w-6 h-6 text-primary" />,
    className: "md:col-span-2 md:row-span-2 bg-gradient-to-br from-background to-primary/5",
    isLarge: true
  },
  {
    title: "Battle-Tested",
    description: "Refined over years of personal use. These systems actually work in reality.",
    icon: <Shield className="w-6 h-6 text-secondary" />,
    className: "bg-background",
  },
  {
    title: "Aesthetically Perfect",
    description: "Functionality shouldn't mean ugly. Every layout is a joy to look at.",
    icon: <Sparkles className="w-6 h-6 text-amber-500" />,
    className: "bg-background",
  },
  {
    title: "Lifetime Updates",
    description: "When Notion updates, we update. You get the new versions for free forever.",
    icon: <RefreshCcw className="w-6 h-6 text-emerald-500" />,
    className: "md:col-span-2 bg-gradient-to-bl from-background to-secondary/5",
  },
  {
    title: "Mobile Optimized",
    description: "Built to function perfectly on your phone.",
    icon: <Smartphone className="w-6 h-6 text-blue-500" />,
    className: "bg-background",
  },
  {
    title: "Fully Customizable",
    description: "You have full access to modify formulas and databases to fit your exact needs.",
    icon: <Code className="w-6 h-6 text-violet-500" />,
    className: "bg-background",
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 relative overflow-hidden bg-background dark:bg-transparent">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Built different.</h2>
          <p className="text-muted-foreground text-lg">
            We don't just sell aesthetic wrappers. We sell robust, functional systems that save you hundreds of hours of setup time.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto auto-rows-[minmax(180px,auto)]">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glass-panel p-8 rounded-3xl group border border-border/50 hover:border-primary/30 transition-all duration-300 flex flex-col justify-between ${feature.className}`}
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-background shadow-sm border border-border/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className={`font-bold mb-3 ${feature.isLarge ? 'text-3xl' : 'text-xl'}`}>{feature.title}</h3>
                <p className={`text-muted-foreground leading-relaxed ${feature.isLarge ? 'text-lg max-w-md' : ''}`}>
                  {feature.description}
                </p>
              </div>
              
              {feature.isLarge && (
                <div className="mt-8 bg-card rounded-xl border border-border p-4 shadow-inner relative overflow-hidden h-32 flex items-center justify-center group-hover:shadow-primary/10 transition-shadow">
                   {/* Abstract graphic for instant setup */}
                   <div className="flex gap-4 items-center relative z-10">
                     <div className="w-16 h-16 bg-muted rounded-lg border border-border/50 shadow-sm flex items-center justify-center">
                       <div className="w-8 h-2 bg-primary/30 rounded"></div>
                     </div>
                     <div className="w-8 h-1 bg-border/50 relative">
                       <motion.div 
                         animate={{ x: [0, 32, 0] }} 
                         transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                         className="absolute top-1/2 -translate-y-1/2 left-0 w-2 h-2 rounded-full bg-primary"
                       />
                     </div>
                     <div className="w-16 h-16 bg-primary/10 rounded-lg border border-primary/20 shadow-sm flex items-center justify-center relative overflow-hidden">
                       <div className="absolute inset-0 bg-primary/20 animate-pulse"></div>
                       <div className="w-8 h-2 bg-primary/80 rounded relative z-10"></div>
                     </div>
                   </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
