import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/landing/MagneticButton";
import { MetalButton } from "@/components/ui/liquid-glass-button";

export function Pricing() {
  const [isBundle, setIsBundle] = useState(true);

  return (
    <section id="pricing" className="py-24 bg-muted/20 dark:bg-transparent">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, transparent pricing.</h2>
          <p className="text-muted-foreground text-lg">
            Invest in your productivity once. Benefit forever.
          </p>
        </motion.div>

        <div className="flex justify-center mb-12">
          <div className="bg-background p-1 rounded-full border border-border/50 inline-flex shadow-sm">
            <button
              onClick={() => setIsBundle(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                !isBundle ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Individual
            </button>
            <button
              onClick={() => setIsBundle(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                isBundle ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              The Bundle
            </button>
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          {isBundle ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-panel border-primary/30 rounded-3xl p-8 md:p-12 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
              
              <div className="grid md:grid-cols-2 gap-12 relative z-10">
                <div>
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
                    Best Value
                  </div>
                  <h3 className="text-3xl font-bold mb-2">The Master Bundle</h3>
                  <p className="text-muted-foreground mb-6">Everything you need to organize your life, track your habits, and do deep work.</p>
                  
                  <div className="flex items-baseline gap-2 mb-8">
                    <span className="text-5xl font-extrabold">$99</span>
                    <span className="text-lg text-muted-foreground line-through">$141</span>
                    <span className="text-sm font-medium text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded ml-2">Save 30%</span>
                  </div>
                  
                  <MagneticButton strength={20} radius={90} className="w-full">
                    <MetalButton variant="gold" className="w-full text-lg mb-4">
                      Get The Bundle
                    </MetalButton>
                  </MagneticButton>
                  <p className="text-xs text-center text-muted-foreground">Secure payment via Stripe. Lifetime access.</p>
                </div>
                
                <div className="space-y-6">
                  <h4 className="font-semibold text-lg">What's included:</h4>
                  <ul className="space-y-4">
                    {[
                      "Notion Life OS Template ($49 value)",
                      "Habit Tracker Pro for Sheets ($29 value)",
                      "Focus Dashboard Template ($39 value)",
                      "Mood & Energy Journal ($24 value)",
                      "Exclusive Discord community access",
                      "Lifetime updates for all templates",
                      "Priority email support"
                    ].map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: "Life OS", price: "$49", tool: "Notion", desc: "Complete life management system" },
                { name: "Habit Tracker", price: "$29", tool: "Google Sheets", desc: "Advanced habit analytics" },
                { name: "Focus Dashboard", price: "$39", tool: "Notion", desc: "Productivity command center" }
              ].map((plan, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-panel p-8 rounded-2xl flex flex-col"
                >
                  <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">{plan.tool}</div>
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6">{plan.desc}</p>
                  <div className="text-3xl font-bold mb-8">{plan.price}</div>
                  
                  <ul className="space-y-3 mb-8 flex-1">
                    <li className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">The complete template</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Setup guide</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Lifetime updates</span>
                    </li>
                  </ul>
                  
                  <Button variant="outline" className="w-full rounded-xl hover:bg-primary/5 border-primary/20">
                    Buy Now
                  </Button>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}