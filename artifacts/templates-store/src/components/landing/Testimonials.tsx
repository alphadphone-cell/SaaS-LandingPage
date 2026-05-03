import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Alex Rivera",
    role: "Freelance Designer",
    content: "The Life OS completely changed how I manage my client projects and personal goals. It's the first time I've stuck with a Notion system for more than a month because it's actually intuitive.",
    avatar: "A"
  },
  {
    name: "Sarah Chen",
    role: "Software Engineer",
    content: "I'm obsessed with data, so the Habit Tracker Pro in Google Sheets is exactly what I was looking for. The heatmap visualizations are beautiful and keep me motivated.",
    avatar: "S"
  },
  {
    name: "Marcus Johnson",
    role: "Agency Owner",
    content: "Bought the bundle for my team. The Focus Dashboard has become our default starting page every morning. The ROI on this was practically immediate.",
    avatar: "M"
  },
  {
    name: "Elena Rostova",
    role: "Content Creator",
    content: "Most Notion templates are overcomplicated and ugly. Flowkit strikes the perfect balance of aesthetic minimalism and actual hardcore functionality. Worth every penny.",
    avatar: "E"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by top performers.</h2>
          <p className="text-muted-foreground text-lg">
            Don't just take our word for it. Join thousands of creators who have leveled up their systems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-8 rounded-2xl flex flex-col"
            >
              <div className="flex text-secondary mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-lg leading-relaxed mb-8 flex-1 italic text-muted-foreground">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}