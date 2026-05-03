import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, Calendar, Layers, Activity, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: "life-os",
    name: "Notion Life OS",
    icon: <Layers className="w-5 h-5" />,
    description: "The ultimate all-in-one life management system. Track your goals, projects, tasks, and resources in one connected workspace.",
    features: ["PARA Method integration", "Daily & Weekly reviews", "Project management", "Resource library"],
    price: "$49",
    color: "from-violet-500/20 to-purple-500/20",
    border: "border-violet-500/30",
    accent: "bg-violet-500"
  },
  {
    id: "habit-tracker",
    name: "Habit Tracker Pro",
    icon: <Activity className="w-5 h-5" />,
    description: "A wildly powerful Google Sheets tracker with automated analytics, streak calculation, and beautiful charts.",
    features: ["Automated dashboards", "Heatmap visualizations", "Mobile-friendly input", "Yearly overview"],
    price: "$29",
    color: "from-emerald-500/20 to-teal-500/20",
    border: "border-emerald-500/30",
    accent: "bg-emerald-500"
  },
  {
    id: "mood-journal",
    name: "Mood & Energy Journal",
    icon: <Calendar className="w-5 h-5" />,
    description: "Understand your mental state. A daily journal with guided reflection prompts and energy level correlation.",
    features: ["Daily prompts", "Energy vs Mood charts", "Trigger tracking", "Weekly summaries"],
    price: "$24",
    color: "from-amber-500/20 to-orange-500/20",
    border: "border-amber-500/30",
    accent: "bg-amber-500"
  },
  {
    id: "focus-dashboard",
    name: "Focus Dashboard",
    icon: <Target className="w-5 h-5" />,
    description: "Your productivity command center. Time blocking, priority matrix, and deep work timers built right in.",
    features: ["Eisenhower matrix", "Pomodoro tracker", "Time blocking schedule", "Distraction log"],
    price: "$39",
    color: "from-rose-500/20 to-red-500/20",
    border: "border-rose-500/30",
    accent: "bg-rose-500"
  }
];

export function Products() {
  return (
    <section id="products" className="py-24 relative overflow-hidden bg-background dark:bg-transparent">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Crafted for top performers.</h2>
          <p className="text-muted-foreground text-lg">
            Stop tweaking systems and start doing the work. Our templates are designed for immediate impact and long-term utility.
          </p>
        </motion.div>

        <Tabs defaultValue="life-os" className="w-full max-w-6xl mx-auto">
          <TabsList className="w-full grid grid-cols-2 md:grid-cols-4 h-auto p-1.5 bg-muted/40 rounded-2xl mb-12 gap-2 border border-border/50 backdrop-blur-sm">
            {products.map((product) => (
              <TabsTrigger
                key={product.id}
                value={product.id}
                className="flex flex-col sm:flex-row items-center gap-2 py-3 rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-md data-[state=active]:border-border transition-all"
              >
                <div className="text-muted-foreground data-[state=active]:text-foreground transition-colors">
                  {product.icon}
                </div>
                <span className="font-semibold">{product.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {products.map((product) => (
            <TabsContent key={product.id} value={product.id} className="mt-0 outline-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className={`rounded-3xl glass-panel border overflow-hidden flex flex-col md:flex-row shadow-2xl relative ${product.border}`}
              >
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl opacity-30 blur-3xl pointer-events-none -z-10 rounded-full translate-x-1/3 -translate-y-1/3" style={{ backgroundImage: `linear-gradient(to bottom left, var(--${product.accent.replace('bg-', '')}), transparent)` }}></div>
                
                <div className="p-8 md:p-12 md:w-1/2 flex flex-col justify-center relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background/50 border border-border/50 w-max mb-6">
                    <span className="flex w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: `var(--${product.accent.replace('bg-', '')})` }}></span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Preview</span>
                  </div>

                  <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">{product.name}</h3>
                  <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                    {product.description}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {product.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${product.accent}`} />
                        <span className="font-medium text-sm text-foreground/80">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4 mt-auto">
                    <Button size="lg" className={`rounded-xl px-8 font-semibold text-white ${product.accent} hover:opacity-90 transition-opacity`}>
                      Get for {product.price}
                    </Button>
                    <Button size="lg" variant="outline" className="rounded-xl px-8 hover:bg-muted font-medium bg-background/50">
                      Live Demo <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
                
                <div className={`md:w-1/2 p-6 md:p-12 flex items-center justify-center min-h-[400px] relative`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-50`}></div>
                  
                  {/* Dynamic Mockups based on product ID */}
                  <div className="w-full max-w-md aspect-square md:aspect-[4/3] bg-background rounded-2xl shadow-2xl border border-white/10 overflow-hidden flex flex-col relative z-10 transform group-hover:scale-[1.02] transition-transform duration-500">
                    
                    {/* Fake Browser Header */}
                    <div className="h-10 border-b border-border/50 flex items-center px-4 justify-between bg-muted/30 shrink-0">
                       <div className="flex gap-2">
                          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                          <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                       </div>
                    </div>

                    <div className="flex-1 p-4 bg-card relative overflow-hidden">
                      
                      {/* 1. Life OS Visualization */}
                      {product.id === "life-os" && (
                        <div className="flex gap-4 h-full">
                          <div className="w-1/3 bg-muted/20 rounded-lg p-3 flex flex-col gap-2 border border-border/50">
                            <div className="h-4 w-1/2 bg-muted rounded mb-2"></div>
                            {[1, 2, 3, 4, 5].map(i => (
                              <div key={i} className="h-6 w-full bg-background rounded border border-border/50 flex items-center px-2">
                                <div className="w-2 h-2 rounded-sm bg-violet-500/50 mr-2"></div>
                                <div className="h-2 w-1/2 bg-muted rounded"></div>
                              </div>
                            ))}
                          </div>
                          <div className="w-2/3 flex flex-col gap-3">
                            <div className="h-16 w-full bg-violet-500/10 border border-violet-500/20 rounded-lg p-3">
                              <div className="h-3 w-1/3 bg-violet-500/50 rounded mb-2"></div>
                              <div className="h-4 w-2/3 bg-foreground/80 rounded"></div>
                            </div>
                            <div className="flex-1 bg-muted/20 rounded-lg border border-border/50 p-3 space-y-3">
                              {[1, 2, 3].map(i => (
                                <div key={i} className="flex items-center gap-3">
                                  <div className="w-4 h-4 rounded border-2 border-muted-foreground/30"></div>
                                  <div className="h-3 w-full bg-muted rounded"></div>
                                  <div className="px-2 py-1 rounded bg-violet-500/20 text-[8px] text-violet-500 font-bold shrink-0">TAG</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 2. Habit Tracker Visualization */}
                      {product.id === "habit-tracker" && (
                        <div className="flex flex-col h-full gap-4">
                          <div className="flex justify-between items-end">
                            <div className="flex flex-col gap-1">
                              <div className="h-3 w-16 bg-muted rounded"></div>
                              <div className="text-3xl font-bold text-emerald-500">84%</div>
                            </div>
                            <div className="h-6 w-24 bg-emerald-500/20 rounded-full flex items-center justify-center text-[10px] text-emerald-500 font-bold">12 DAY STREAK</div>
                          </div>
                          <div className="flex-1 bg-muted/10 border border-border/50 rounded-lg p-3 grid grid-cols-7 gap-1">
                            {Array.from({ length: 28 }).map((_, i) => {
                              // Generate fake heatmap data
                              const isGreen = Math.random() > 0.3;
                              const intensity = isGreen ? Math.floor(Math.random() * 4) + 1 : 0;
                              const bgClass = intensity === 0 ? "bg-muted/30" : 
                                              intensity === 1 ? "bg-emerald-500/30" : 
                                              intensity === 2 ? "bg-emerald-500/50" : 
                                              intensity === 3 ? "bg-emerald-500/70" : "bg-emerald-500";
                              return <div key={i} className={`w-full aspect-square rounded-sm ${bgClass}`}></div>
                            })}
                          </div>
                        </div>
                      )}

                      {/* 3. Mood Journal Visualization */}
                      {product.id === "mood-journal" && (
                        <div className="flex flex-col h-full gap-4">
                          <div className="h-24 bg-amber-500/10 border border-amber-500/20 rounded-lg flex items-end p-2 overflow-hidden relative">
                            {/* Fake wavy line chart */}
                            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                              <path d="M0,50 C20,20 30,80 50,50 C70,20 80,80 100,50 L100,100 L0,100 Z" className="fill-amber-500/20 stroke-amber-500" strokeWidth="2" />
                            </svg>
                            <div className="relative z-10 font-bold text-amber-500 text-sm bg-background/80 px-2 py-1 rounded">Mood Trend</div>
                          </div>
                          <div className="flex-1 bg-muted/10 border border-border/50 rounded-lg p-4 space-y-4">
                            <div className="h-4 w-1/3 bg-foreground/70 rounded"></div>
                            <div className="space-y-2">
                              <div className="h-2 w-full bg-muted rounded"></div>
                              <div className="h-2 w-full bg-muted rounded"></div>
                              <div className="h-2 w-3/4 bg-muted rounded"></div>
                            </div>
                            <div className="flex gap-2">
                              <div className="h-6 w-16 bg-amber-500/20 rounded-full"></div>
                              <div className="h-6 w-20 bg-amber-500/20 rounded-full"></div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 4. Focus Dashboard Visualization */}
                      {product.id === "focus-dashboard" && (
                        <div className="flex flex-col h-full gap-4">
                          <div className="flex gap-4 h-1/2">
                            <div className="w-1/2 bg-rose-500/10 border border-rose-500/20 rounded-lg p-3 flex flex-col items-center justify-center relative">
                              <svg className="w-16 h-16 transform -rotate-90">
                                <circle cx="32" cy="32" r="28" className="stroke-muted fill-none" strokeWidth="6" />
                                <circle cx="32" cy="32" r="28" className="stroke-rose-500 fill-none" strokeWidth="6" strokeDasharray="175" strokeDashoffset="40" />
                              </svg>
                              <div className="absolute inset-0 flex items-center justify-center text-lg font-bold text-rose-500">25:00</div>
                            </div>
                            <div className="w-1/2 bg-muted/10 border border-border/50 rounded-lg p-3 space-y-2">
                              <div className="h-3 w-1/2 bg-foreground/70 rounded"></div>
                              <div className="h-6 bg-background rounded border border-rose-500/50"></div>
                              <div className="h-6 bg-background rounded border border-border"></div>
                            </div>
                          </div>
                          {/* Priority Matrix */}
                          <div className="flex-1 grid grid-cols-2 gap-2">
                            <div className="bg-rose-500/20 rounded-lg p-2"><div className="h-2 w-1/2 bg-rose-500/50 rounded mb-2"></div><div className="h-4 bg-background rounded"></div></div>
                            <div className="bg-amber-500/20 rounded-lg p-2"><div className="h-2 w-1/2 bg-amber-500/50 rounded mb-2"></div><div className="h-4 bg-background rounded"></div></div>
                            <div className="bg-blue-500/20 rounded-lg p-2"><div className="h-2 w-1/2 bg-blue-500/50 rounded mb-2"></div><div className="h-4 bg-background rounded"></div></div>
                            <div className="bg-muted/30 rounded-lg p-2"><div className="h-2 w-1/2 bg-muted/50 rounded mb-2"></div></div>
                          </div>
                        </div>
                      )}

                    </div>
                  </div>
                </div>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
