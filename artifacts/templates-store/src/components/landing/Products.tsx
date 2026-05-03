import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, Calendar, Layers, Activity, Target, ShoppingCart, CheckCircle2, Loader2, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { useListProducts } from "@workspace/api-client-react";
import type { Product } from "@workspace/api-client-react";

// ─── Visual metadata (things the API doesn't know about) ──────────────────────

const VISUAL: Record<string, {
  icon: React.ReactNode;
  glowColor: string;
  border: string;
  accent: string;
}> = {
  "life-os": {
    icon: <Layers className="w-5 h-5" />,
    glowColor: "rgba(139,92,246,0.45)",
    border: "border-violet-500/30",
    accent: "bg-violet-500",
  },
  "habit-tracker": {
    icon: <Activity className="w-5 h-5" />,
    glowColor: "rgba(16,185,129,0.40)",
    border: "border-emerald-500/30",
    accent: "bg-emerald-500",
  },
  "mood-journal": {
    icon: <Calendar className="w-5 h-5" />,
    glowColor: "rgba(245,158,11,0.40)",
    border: "border-amber-500/30",
    accent: "bg-amber-500",
  },
  "focus-dashboard": {
    icon: <Target className="w-5 h-5" />,
    glowColor: "rgba(244,63,94,0.40)",
    border: "border-rose-500/30",
    accent: "bg-rose-500",
  },
};

const FALLBACK_VISUAL = {
  icon: <Package className="w-5 h-5" />,
  glowColor: "rgba(139,92,246,0.35)",
  border: "border-primary/20",
  accent: "bg-primary",
};

// ─── 3D Tilt Card ──────────────────────────────────────────────────────────────

interface Product3DCardProps {
  image: string;
  name: string;
  accentRgb: string;
  glowColor: string;
}

function Product3DCard({ image, name, accentRgb, glowColor }: Product3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [gloss, setGloss] = useState({ x: 50, y: 50 });
  const [hovering, setHovering] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rawY, { stiffness: 180, damping: 22 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const card = cardRef.current;
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const cx = (e.clientX - left) / width;
    const cy = (e.clientY - top) / height;
    rawX.set((cy - 0.5) * -26);
    rawY.set((cx - 0.5) * 26);
    setGloss({ x: cx * 100, y: cy * 100 });
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setHovering(false);
  };

  return (
    <div style={{ perspective: "1100px" }} className="w-full max-w-lg mx-auto">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: prefersReduced ? 0 : rotateX,
          rotateY: prefersReduced ? 0 : rotateY,
          transformStyle: "preserve-3d",
          boxShadow: hovering
            ? `0 36px 72px rgba(0,0,0,0.55), 0 0 80px ${glowColor}, inset 0 0 0 1px rgba(255,255,255,0.09)`
            : `0 8px 28px rgba(0,0,0,0.28), inset 0 0 0 1px rgba(255,255,255,0.05)`,
          transition: "box-shadow 0.35s ease",
        }}
        whileHover={prefersReduced ? {} : { scale: 1.04 }}
        transition={{ scale: { type: "spring", stiffness: 210, damping: 22 } }}
        className="relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer select-none"
        role="img"
        aria-label={`${name} interface preview`}
      >
        <img src={image} alt={`${name} preview`} className="absolute inset-0 w-full h-full object-cover" draggable={false} />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(145deg, rgba(0,0,0,0.0) 30%, rgba(0,0,0,0.62) 100%)", transform: "translateZ(4px)" }} />
        <div className="absolute inset-x-0 bottom-0 h-[55%] pointer-events-none" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.78) 0%, transparent 100%)", transform: "translateZ(6px)" }} />
        <div className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden" style={{ opacity: hovering ? 1 : 0, transition: "opacity 0.22s ease", background: `radial-gradient(ellipse 65% 55% at ${gloss.x}% ${gloss.y}%, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.07) 38%, transparent 68%)`, transform: "translateZ(14px)" }} />
        <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{ boxShadow: `inset 0 0 0 1.5px rgba(${accentRgb}, ${hovering ? 0.65 : 0.22})`, transition: "box-shadow 0.35s ease", transform: "translateZ(16px)" }} />
        <div className="absolute top-4 left-4 pointer-events-none" style={{ transform: "translateZ(30px)" }}>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest backdrop-blur-md" style={{ background: `rgba(${accentRgb}, 0.28)`, border: `1px solid rgba(${accentRgb}, 0.55)`, color: "rgba(255,255,255,0.95)", textShadow: "0 1px 4px rgba(0,0,0,0.5)" }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: `rgb(${accentRgb})` }} />
            Live Preview
          </div>
        </div>
        {hovering && (
          <div className="absolute top-4 right-4 pointer-events-none" style={{ transform: "translateZ(28px)" }}>
            <div className="grid grid-cols-3 gap-1 opacity-60">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="w-1 h-1 rounded-full" style={{ backgroundColor: `rgb(${accentRgb})`, opacity: 0.4 + (i % 3) * 0.2 }} />
              ))}
            </div>
          </div>
        )}
        <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between pointer-events-none" style={{ transform: "translateZ(22px)" }}>
          <div>
            <p className="text-white/55 text-[10px] font-semibold uppercase tracking-[0.18em] mb-0.5">Flowkit Template</p>
            <p className="text-white font-bold text-xl leading-tight" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.7)" }}>{name}</p>
          </div>
          <motion.div
            className="w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md"
            style={{ background: `rgba(${accentRgb}, 0.38)`, border: `1px solid rgba(${accentRgb}, 0.55)` }}
            animate={hovering ? { x: [0, 3, 0] } : {}}
            transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
          >
            <ArrowRight className="w-4 h-4 text-white" />
          </motion.div>
        </div>
      </motion.div>
      <div
        className="mx-6 h-8 rounded-b-2xl blur-xl opacity-40 transition-opacity duration-300"
        style={{ background: `linear-gradient(to bottom, ${glowColor}, transparent)`, opacity: hovering ? 0.55 : 0.22, transform: "scaleY(-0.3) scaleX(0.85) translateY(-4px)", transformOrigin: "top" }}
      />
    </div>
  );
}

// ─── Section ───────────────────────────────────────────────────────────────────

export function Products() {
  const { addItem, isInCart } = useCart();
  const [justAdded, setJustAdded] = useState<string | null>(null);

  const { data: products, isLoading, isError } = useListProducts();

  const handleAdd = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      accentRgb: product.accentRgb,
    });
    setJustAdded(product.id);
    setTimeout(() => setJustAdded(null), 1800);
  };

  const visibleProducts = products?.filter(p => p.active && p.id !== "bundle") ?? [];

  return (
    <section id="products" className="py-24 relative overflow-hidden bg-background dark:bg-transparent">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />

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
            Stop tweaking systems and start doing the work. Our templates are built for immediate impact and long-term utility.
          </p>
        </motion.div>

        {/* Loading state */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center gap-3 py-24 text-muted-foreground"
            >
              <Loader2 className="w-6 h-6 animate-spin" />
              <span>Loading templates…</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error state */}
        {isError && (
          <div className="text-center py-24 text-muted-foreground">
            <p>Could not load templates. Please refresh the page.</p>
          </div>
        )}

        {/* Products tabs */}
        {!isLoading && !isError && visibleProducts.length > 0 && (
          <Tabs defaultValue={visibleProducts[0]?.id} className="w-full max-w-6xl mx-auto">
            <TabsList className="w-full grid grid-cols-2 md:grid-cols-4 h-auto p-1.5 bg-muted/40 rounded-2xl mb-12 gap-2 border border-border/50 backdrop-blur-sm">
              {visibleProducts.map((p) => {
                const vis = VISUAL[p.id] ?? FALLBACK_VISUAL;
                return (
                  <TabsTrigger
                    key={p.id}
                    value={p.id}
                    className="flex flex-col sm:flex-row items-center gap-2 py-3 rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-md transition-all"
                  >
                    <span className="text-muted-foreground">{vis.icon}</span>
                    <span className="font-semibold text-sm">{p.name}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {visibleProducts.map((product) => {
              const vis = VISUAL[product.id] ?? FALLBACK_VISUAL;
              const added = justAdded === product.id || isInCart(product.id);

              return (
                <TabsContent key={product.id} value={product.id} className="mt-0 outline-none">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className={`rounded-3xl glass-panel border overflow-visible flex flex-col md:flex-row shadow-2xl relative ${vis.border}`}
                  >
                    {/* Ambient glow */}
                    <div
                      className="absolute -top-16 -right-16 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none"
                      style={{ backgroundColor: `rgb(${product.accentRgb})` }}
                    />

                    {/* Left: text */}
                    <div className="p-8 md:p-12 md:w-1/2 flex flex-col justify-center relative z-10">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/60 border border-border/50 w-max mb-6">
                        <span className="flex w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: `rgb(${product.accentRgb})` }} />
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Available Now</span>
                      </div>

                      <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">{product.name}</h3>
                      <p className="text-muted-foreground text-lg mb-8 leading-relaxed">{product.description}</p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
                        {product.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `rgba(${product.accentRgb},0.18)` }}>
                              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: `rgb(${product.accentRgb})` }} />
                            </div>
                            <span className="font-medium text-sm text-foreground/80">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 mt-auto">
                        <motion.div whileTap={{ scale: 0.96 }}>
                          <Button
                            size="lg"
                            onClick={() => handleAdd(product)}
                            className={`rounded-xl px-8 font-semibold text-white gap-2 transition-all duration-300 ${
                              added ? "bg-emerald-500 hover:bg-emerald-500" : `${vis.accent} hover:opacity-90`
                            }`}
                          >
                            {added ? (
                              <><CheckCircle2 className="w-5 h-5" /> Added to Cart</>
                            ) : (
                              <><ShoppingCart className="w-5 h-5" /> Add to Cart · ${product.price}</>
                            )}
                          </Button>
                        </motion.div>
                        <Button size="lg" variant="outline" className="rounded-xl px-8 hover:bg-muted font-medium bg-background/50">
                          Live Demo <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>

                    {/* Right: 3D card */}
                    <div className="md:w-1/2 p-6 md:p-10 flex items-center justify-center min-h-[420px] relative overflow-visible">
                      <Product3DCard
                        image={product.image}
                        name={product.name}
                        accentRgb={product.accentRgb}
                        glowColor={vis.glowColor}
                      />
                    </div>
                  </motion.div>
                </TabsContent>
              );
            })}
          </Tabs>
        )}
      </div>
    </section>
  );
}
