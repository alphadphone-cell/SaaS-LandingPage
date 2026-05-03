import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Lock, ShieldCheck, Download, Loader2, CheckCircle2 } from "lucide-react";
import { MagneticButton } from "@/components/landing/MagneticButton";
import { LiquidButton, MetalButton } from "@/components/ui/liquid-glass-button";
import { useWaitlist } from "@/context/waitlist-context";
import { useJoinWaitlist } from "@workspace/api-client-react";

export function CTA() {
  const { openWaitlist } = useWaitlist();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { mutate: joinWaitlist, isPending } = useJoinWaitlist({
    mutation: {
      onSuccess: () => {
        setSubscribed(true);
        setErrorMsg(null);
      },
      onError: (err: unknown) => {
        const message =
          (err as { data?: { message?: string } })?.data?.message ??
          "Something went wrong. Please try again.";
        setErrorMsg(message);
      },
    },
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isPending) return;
    setErrorMsg(null);
    joinWaitlist({ data: { email, source: "cta-section" } });
  };

  return (
    <section className="py-32 relative overflow-hidden bg-background dark:bg-transparent">
      {/* AI-generated video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <source src="/videos/section_bg_glass.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, hsl(var(--background)/0.92) 0%, hsl(var(--background)/0.75) 50%, hsl(var(--background)/0.92) 100%)",
          zIndex: 1,
        }}
      />

      <div className="container mx-auto px-4 md:px-6 relative" style={{ zIndex: 10 }}>
        {/* Main CTA card with animated border */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto rounded-3xl p-px cta-border shadow-2xl"
        >
          <div className="bg-card/90 backdrop-blur-xl rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/8 to-secondary/5 pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold uppercase tracking-widest mb-6"
            >
              423 people bought this week
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-3xl md:text-5xl font-black tracking-tighter mb-6 relative z-10"
            >
              Stop organizing.{" "}
              <br className="hidden md:block" />
              <span className="text-gradient">Start executing.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto relative z-10"
            >
              Join 10,000+ top performers who use Flowkit to manage their life, track their
              habits, and do their best work.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10"
            >
              <MagneticButton strength={26} radius={100}>
                <MetalButton
                  variant="primary"
                  onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Get The Bundle — $99
                  <ArrowRight className="ml-2 w-5 h-5" />
                </MetalButton>
              </MagneticButton>
              <MagneticButton strength={14}>
                <LiquidButton
                  size="xl"
                  className="w-full sm:w-auto text-base font-medium text-foreground"
                  onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Browse Templates
                </LiquidButton>
              </MagneticButton>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground relative z-10"
            >
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-primary" />
                <span>Secure checkout</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>30-day guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <Download className="w-4 h-4 text-primary" />
                <span>Instant access</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Email capture — wired to waitlist API */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-md mx-auto mt-20 text-center"
        >
          <h3 className="font-semibold text-lg mb-2">Not ready to buy?</h3>
          <p className="text-muted-foreground text-sm mb-6">
            Join our newsletter and get a free mini-dashboard template.
          </p>

          <AnimatePresence mode="wait">
            {subscribed ? (
              <motion.div
                key="subscribed"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-center gap-2 text-emerald-500 font-semibold py-3"
              >
                <CheckCircle2 className="w-5 h-5" />
                You're on the list! Check your inbox.
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSubscribe}
                className="flex flex-col gap-2"
              >
                <div className="flex gap-2">
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    disabled={isPending}
                    className="rounded-full h-12 bg-background/60 focus-visible:ring-primary/70 transition-all border-border/50 focus-visible:shadow-[0_0_20px_hsl(var(--primary)/0.3)]"
                  />
                  <Button
                    type="submit"
                    disabled={isPending || !email}
                    className="rounded-full h-12 px-6 bg-secondary text-secondary-foreground hover:bg-secondary/90 shrink-0 gap-2"
                  >
                    {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Subscribe"}
                  </Button>
                </div>
                {errorMsg && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={`text-xs px-3 py-1.5 rounded-full ${
                      errorMsg.includes("already")
                        ? "text-amber-600 bg-amber-500/10"
                        : "text-destructive bg-destructive/10"
                    }`}
                  >
                    {errorMsg}
                  </motion.p>
                )}
              </motion.form>
            )}
          </AnimatePresence>

          <button
            onClick={() => openWaitlist("cta-section")}
            className="mt-4 text-xs text-muted-foreground/60 hover:text-muted-foreground underline underline-offset-2 transition-colors"
          >
            Get early access + 20% off instead →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
