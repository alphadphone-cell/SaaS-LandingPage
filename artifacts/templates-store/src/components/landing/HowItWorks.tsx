import { motion } from "framer-motion";
import { LayoutTemplate, Copy, Rocket } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: <LayoutTemplate className="w-8 h-8 text-primary" />,
      title: "Choose your template",
      description: "Select from our 4 specialized categories or grab the master bundle."
    },
    {
      icon: <Copy className="w-8 h-8 text-secondary" />,
      title: "Duplicate in one click",
      description: "Instantly copy the complete system into your own workspace."
    },
    {
      icon: <Rocket className="w-8 h-8 text-primary" />,
      title: "Start your system",
      description: "Everything is pre-configured and ready to use immediately."
    }
  ];

  return (
    <section className="py-24 bg-muted/20 dark:bg-transparent relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Up and running in 3 minutes.</h2>
          <p className="text-muted-foreground text-lg">
            No complex setup, no coding required. Just duplicate and go.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20" />
          
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeInOut", delay: 0.2 }}
            className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-primary via-secondary to-primary origin-left z-0" 
          />

          <div className="grid md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 rounded-2xl glass-panel flex items-center justify-center mb-6 relative group-hover:-translate-y-2 transition-transform duration-300">
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
