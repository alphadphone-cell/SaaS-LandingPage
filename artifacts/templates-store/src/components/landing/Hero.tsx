import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Layout, Calendar, Bell, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollScene3D } from "@/components/landing/ScrollScene3D";
import { MagneticButton } from "@/components/landing/MagneticButton";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { useTheme } from "@/components/theme-provider";

export function Hero() {
  const scrollProgress = useRef(0);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const section = document.getElementById("hero-section");
    const onScroll = () => {
      const scrollY = window.scrollY;
      const sectionH = section?.offsetHeight ?? window.innerHeight;
      scrollProgress.current = Math.min(1, scrollY / sectionH);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex items-center justify-center pt-32 pb-24 overflow-hidden"
    >
      {/* AI-Generated Video background (subtle, behind 3D) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-[0.12] pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <source src="/videos/hero_bg_tunnel.mp4" type="video/mp4" />
      </video>

      {/* 3D Three.js Scene */}
      <ScrollScene3D
        scrollProgress={scrollProgress}
        videoSrc="/videos/3d_wireframe_bg.mp4"
      />

      {/* Gradient veil — dark mode: deep dark; light mode: soft white fade */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 80% 60% at 50% 40%, transparent 0%, rgba(8,6,24,0.5) 60%, rgba(8,6,24,0.85) 100%)"
            : "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(255,255,255,0.0) 0%, rgba(248,248,255,0.6) 60%, rgba(245,245,255,0.92) 100%)",
          zIndex: 1,
        }}
      />

      {/* Noise texture */}
      <div className="noise-overlay" style={{ zIndex: 2 }} />

      {/* ── Hero content ── */}
      <div className="container mx-auto px-4 md:px-6 relative" style={{ zIndex: 10 }}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border-primary/20 text-sm font-medium mb-8 hover:bg-primary/5 transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-secondary" />
            <span className="text-foreground">New — Notion Life OS v3.0 is live</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-[1.05]"
          >
            The ultimate system for{" "}
            <br className="hidden md:block" />
            <span className="text-gradient">obsessive creators.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Stop building from scratch. Get access to the exact Notion templates, Google
            Sheets trackers, and dashboards used by top-performing solopreneurs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <MagneticButton strength={22}>
              <LiquidButton
                size="xxl"
                className="w-full sm:w-auto text-base font-semibold text-foreground"
                onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
              >
                Explore Templates
                <ArrowRight className="w-5 h-5" />
              </LiquidButton>
            </MagneticButton>
            <MagneticButton strength={16}>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-14 px-8 text-base rounded-full border-border/50 hover:bg-muted/50 transition-all glass-panel font-medium"
                onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
              >
                View Bundle Pricing
              </Button>
            </MagneticButton>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-12 flex flex-col items-center justify-center gap-4"
          >
            <div className="flex -space-x-3">
              {[
                "from-violet-400 to-purple-600",
                "from-amber-400 to-orange-500",
                "from-blue-400 to-cyan-500",
                "from-emerald-400 to-teal-500",
                "from-rose-400 to-pink-500",
              ].map((grad, i) => (
                <div
                  key={i}
                  className={`w-10 h-10 rounded-full border-2 border-background bg-gradient-to-br ${grad}`}
                />
              ))}
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="flex gap-0.5 text-secondary">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-muted-foreground font-medium">
                Trusted by 10,000+ creators &amp; founders
              </p>
            </div>
          </motion.div>
        </div>

        {/* ── Data-rich Dashboard Mockup ── */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 mx-auto max-w-5xl rounded-2xl overflow-hidden glass-panel p-2 shadow-2xl relative border border-white/20"
        >
          <div
            className="absolute inset-0 pointer-events-none z-10"
            style={{
              background:
                "linear-gradient(to bottom, transparent 50%, hsl(var(--background)) 100%)",
            }}
          />
          <div className="rounded-xl overflow-hidden bg-card border border-border shadow-inner flex flex-col h-[500px]">
            {/* Browser chrome */}
            <div className="h-12 bg-muted/20 border-b border-border flex items-center px-4 justify-between shrink-0">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="h-6 w-64 bg-background border border-border rounded-md flex items-center px-2">
                <span className="text-[10px] text-muted-foreground">flowkit.app/dashboard</span>
              </div>
              <div className="w-16" />
            </div>

            {/* App layout */}
            <div className="flex flex-1 overflow-hidden">
              {/* Sidebar */}
              <div className="w-48 border-r border-border bg-muted/10 p-4 flex-col gap-4 hidden sm:flex">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded bg-primary text-white flex items-center justify-center">
                    <Layout className="w-3 h-3" />
                  </div>
                  <span className="font-semibold text-sm">Flowkit OS</span>
                </div>
                <div className="space-y-1">
                  {["Dashboard", "Tasks", "Projects", "Notes", "Habits"].map((item, i) => (
                    <div
                      key={i}
                      className={`px-2 py-1.5 rounded-md text-sm flex items-center gap-2 ${
                        i === 0
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-muted-foreground"
                      }`}
                    >
                      {i === 0 ? (
                        <Layout className="w-3.5 h-3.5" />
                      ) : (
                        <Calendar className="w-3.5 h-3.5" />
                      )}
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Main */}
              <div className="flex-1 p-6 bg-card overflow-hidden flex flex-col gap-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold">Good morning, Creator</h2>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                      <Bell className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>
                </div>

                {/* Stat cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: "Tasks Done", value: "24", color: "text-primary" },
                    { label: "Focus Hrs", value: "6.5h", color: "text-secondary" },
                    { label: "Streak", value: "12d", color: "text-emerald-500" },
                    { label: "Score", value: "94", color: "text-blue-500" },
                  ].map((stat, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl border border-border bg-background shadow-sm flex flex-col gap-1 hover:border-primary/30 transition-colors"
                    >
                      <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                        {stat.label}
                      </span>
                      <span className={`text-2xl font-black ${stat.color}`}>{stat.value}</span>
                    </div>
                  ))}
                </div>

                {/* Chart + Tasks */}
                <div className="flex gap-6 flex-1 min-h-0">
                  <div className="flex-1 border border-border rounded-xl bg-background p-5 flex flex-col">
                    <h3 className="text-sm font-semibold mb-4">Weekly Output</h3>
                    <div className="flex-1 flex items-end justify-between gap-2 md:gap-4 pb-2">
                      {[40, 65, 30, 85, 55, 90, 45].map((height, i) => (
                        <div key={i} className="w-full flex flex-col items-center gap-2 group">
                          <div className="w-full bg-muted rounded-t-sm" style={{ height: "100px", display: "flex", alignItems: "flex-end" }}>
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: `${height}%` }}
                              transition={{ duration: 1, delay: 0.5 + i * 0.1, type: "spring" }}
                              className={`w-full rounded-t-sm ${
                                i === 3 || i === 5
                                  ? "bg-primary"
                                  : "bg-primary/30 group-hover:bg-primary/50"
                              }`}
                            />
                          </div>
                          <span className="text-[10px] text-muted-foreground">
                            {["M", "T", "W", "T", "F", "S", "S"][i]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="w-1/3 border border-border rounded-xl bg-background p-5 hidden md:flex flex-col gap-3">
                    <h3 className="text-sm font-semibold mb-2">Up Next</h3>
                    {[
                      { title: "Record new module", time: "10:00 AM", tag: "Work" },
                      { title: "Review designs", time: "1:00 PM", tag: "Client" },
                      { title: "Newsletter draft", time: "3:30 PM", tag: "Content" },
                    ].map((task, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="w-4 h-4 rounded-full border-2 border-muted-foreground/30 mt-0.5 shrink-0" />
                        <div className="flex flex-col gap-1 w-full">
                          <span className="text-sm font-medium leading-none">{task.title}</span>
                          <div className="flex justify-between items-center w-full">
                            <span className="text-[10px] text-muted-foreground">{task.time}</span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-primary/10 text-primary font-medium">
                              {task.tag}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
