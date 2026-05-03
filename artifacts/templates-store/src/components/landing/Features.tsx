import { motion } from "framer-motion";
import { Zap, Shield, Sparkles, RefreshCcw, Smartphone, Code } from "lucide-react";

const features = [
  {
    title: "Instant Setup",
    description: "Duplicate the templates to your workspace in one click. No complicated API connections or integrations required.",
    icon: <Zap className="w-6 h-6 text-primary" />
  },
  {
    title: "Battle-Tested",
    description: "Refined over years of personal use and feedback from thousands of creators. These systems actually work.",
    icon: <Shield className="w-6 h-6 text-primary" />
  },
  {
    title: "Aesthetically Perfect",
    description: "Functionality shouldn't mean ugly. Every pixel, color, and layout is designed to be a joy to look at.",
    icon: <Sparkles className="w-6 h-6 text-primary" />
  },
  {
    title: "Lifetime Updates",
    description: "When Notion or Google Sheets add new features, we update the templates. You get the new versions for free.",
    icon: <RefreshCcw className="w-6 h-6 text-primary" />
  },
  {
    title: "Mobile Optimized",
    description: "Dashboards built specifically to look good and function perfectly on your phone, not just desktop.",
    icon: <Smartphone className="w-6 h-6 text-primary" />
  },
  {
    title: "Fully Customizable",
    description: "Not locked down. You have full access to modify the formulas, databases, and layouts to fit your exact needs.",
    icon: <Code className="w-6 h-6 text-primary" />
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why choose Flowkit?</h2>
          <p className="text-muted-foreground text-lg">
            We don't just sell aesthetic wrappers. We sell robust, functional systems that save you hundreds of hours of setup time.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-8 rounded-2xl hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}