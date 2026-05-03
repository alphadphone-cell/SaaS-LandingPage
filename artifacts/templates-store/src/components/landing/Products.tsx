import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, Download, Calendar, Layers, Activity, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: "life-os",
    name: "Notion Life OS",
    icon: <Layers className="w-5 h-5" />,
    description: "The ultimate all-in-one life management system. Track your goals, projects, tasks, and resources in one connected workspace.",
    features: ["PARA Method integration", "Daily & Weekly reviews", "Project management", "Resource library"],
    price: "$49",
    color: "from-blue-500/20 to-purple-500/20",
    border: "border-blue-500/30"
  },
  {
    id: "habit-tracker",
    name: "Habit Tracker Pro",
    icon: <Activity className="w-5 h-5" />,
    description: "A wildly powerful Google Sheets tracker with automated analytics, streak calculation, and beautiful charts.",
    features: ["Automated dashboards", "Heatmap visualizations", "Mobile-friendly input", "Yearly overview"],
    price: "$29",
    color: "from-emerald-500/20 to-teal-500/20",
    border: "border-emerald-500/30"
  },
  {
    id: "mood-journal",
    name: "Mood & Energy Journal",
    icon: <Calendar className="w-5 h-5" />,
    description: "Understand your mental state. A daily journal with guided reflection prompts and energy level correlation.",
    features: ["Daily prompts", "Energy vs Mood charts", "Trigger tracking", "Weekly summaries"],
    price: "$24",
    color: "from-amber-500/20 to-orange-500/20",
    border: "border-amber-500/30"
  },
  {
    id: "focus-dashboard",
    name: "Focus Dashboard",
    icon: <Target className="w-5 h-5" />,
    description: "Your productivity command center. Time blocking, priority matrix, and deep work timers built right in.",
    features: ["Eisenhower matrix", "Pomodoro tracker", "Time blocking schedule", "Distraction log"],
    price: "$39",
    color: "from-rose-500/20 to-red-500/20",
    border: "border-rose-500/30"
  }
];

export function Products() {
  return (
    <section id="products" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Crafted for top performers.</h2>
          <p className="text-muted-foreground text-lg">
            Stop tweaking systems and start doing the work. Our templates are designed for immediate impact and long-term utility.
          </p>
        </motion.div>

        <Tabs defaultValue="life-os" className="w-full max-w-5xl mx-auto">
          <TabsList className="w-full grid grid-cols-2 md:grid-cols-4 h-auto p-1 bg-muted/50 rounded-xl mb-8 gap-1">
            {products.map((product) => (
              <TabsTrigger
                key={product.id}
                value={product.id}
                className="flex items-center gap-2 py-3 rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all"
              >
                <div className="hidden sm:block text-muted-foreground data-[state=active]:text-foreground">
                  {product.icon}
                </div>
                <span className="font-medium">{product.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {products.map((product) => (
            <TabsContent key={product.id} value={product.id} className="mt-0 outline-none">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`rounded-2xl glass-panel border overflow-hidden flex flex-col md:flex-row ${product.border}`}
              >
                <div className="p-8 md:p-12 md:w-1/2 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${product.color}`}>
                      {product.icon}
                    </div>
                    <h3 className="text-2xl font-bold">{product.name}</h3>
                  </div>
                  
                  <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                    {product.description}
                  </p>
                  
                  <div className="space-y-3 mb-8">
                    {product.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="font-medium text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-4 mt-auto">
                    <Button className="rounded-full px-6 flex-1 sm:flex-none">
                      Get for {product.price}
                    </Button>
                    <Button variant="ghost" className="rounded-full px-6 hover:bg-muted">
                      Preview <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
                
                <div className={`md:w-1/2 bg-gradient-to-br ${product.color} p-6 flex items-center justify-center min-h-[300px]`}>
                  {/* Abstract preview of the product */}
                  <div className="w-full max-w-sm aspect-[4/3] bg-card rounded-xl shadow-2xl border border-border/50 overflow-hidden flex flex-col">
                     <div className="h-10 border-b border-border/50 flex items-center px-4 justify-between bg-muted/20">
                        <div className="flex gap-2">
                           <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/30"></div>
                           <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/30"></div>
                        </div>
                        <div className="h-4 w-24 bg-muted rounded"></div>
                     </div>
                     <div className="flex-1 p-4 flex gap-4">
                        <div className="w-1/4 space-y-2">
                           <div className="h-3 w-full bg-muted rounded"></div>
                           <div className="h-3 w-4/5 bg-muted rounded"></div>
                           <div className="h-3 w-full bg-muted rounded"></div>
                           <div className="h-3 w-3/4 bg-muted rounded"></div>
                        </div>
                        <div className="w-3/4 bg-background rounded border border-border/50 p-3 space-y-3">
                           <div className="h-6 w-1/2 bg-primary/20 rounded"></div>
                           <div className="h-20 w-full bg-muted/30 rounded"></div>
                           <div className="flex gap-2">
                              <div className="h-10 flex-1 bg-muted/30 rounded"></div>
                              <div className="h-10 flex-1 bg-muted/30 rounded"></div>
                           </div>
                        </div>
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