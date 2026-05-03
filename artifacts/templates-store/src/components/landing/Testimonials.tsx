import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Alex Rivera",
    role: "Freelance Designer",
    content: "The Life OS completely changed how I manage my client projects and personal goals. It's the first time I've stuck with a Notion system for more than a month because it's actually intuitive.",
    avatar: "AR",
    color: "from-blue-500 to-cyan-500",
    handle: "@ariveradesign"
  },
  {
    name: "Sarah Chen",
    role: "Software Engineer",
    content: "I'm obsessed with data, so the Habit Tracker Pro in Google Sheets is exactly what I was looking for. The heatmap visualizations are beautiful and keep me motivated.",
    avatar: "SC",
    color: "from-emerald-500 to-teal-500",
    handle: "@sarahcodes"
  },
  {
    name: "Marcus Johnson",
    role: "Agency Owner",
    content: "Bought the bundle for my team. The Focus Dashboard has become our default starting page every morning. The ROI on this was practically immediate.",
    avatar: "MJ",
    color: "from-orange-500 to-amber-500",
    handle: "@marcusj_agency"
  },
  {
    name: "Elena Rostova",
    role: "Content Creator",
    content: "Most Notion templates are overcomplicated and ugly. Flowkit strikes the perfect balance of aesthetic minimalism and actual hardcore functionality. Worth every penny.",
    avatar: "ER",
    color: "from-violet-500 to-purple-500",
    handle: "@elena_creates"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 relative bg-muted/10 border-y border-border/40">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Hero Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto mb-20 text-center"
        >
          <div className="flex justify-center text-amber-400 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-current" />
            ))}
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight mb-10 leading-tight">
            "I've bought probably 10 different Notion templates over the years. <span className="text-primary font-bold">This is the only one I still use 6 months later.</span> The architecture is brilliant."
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary p-0.5">
              <div className="w-full h-full bg-background rounded-full flex items-center justify-center text-lg font-bold">
                JD
              </div>
            </div>
            <div className="text-left">
              <div className="font-bold text-lg">Jordan Davis</div>
              <div className="text-muted-foreground">Founder, Studio X</div>
            </div>
          </div>
        </motion.div>

        {/* Rating Summary */}
        <div className="flex flex-col items-center justify-center mb-12 gap-2">
          <div className="flex gap-1 text-amber-400">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
          </div>
          <p className="font-semibold text-lg">4.9 out of 5 <span className="text-muted-foreground font-normal">from 847 reviews</span></p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-8 rounded-3xl flex flex-col hover:shadow-xl transition-shadow border border-border/50"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center font-bold text-white shadow-sm`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-bold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-primary font-medium">{testimonial.handle}</div>
                </div>
              </div>
              <p className="text-lg leading-relaxed flex-1 text-muted-foreground">
                "{testimonial.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
