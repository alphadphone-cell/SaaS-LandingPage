import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, CheckCircle2, Loader2, ArrowRight, Sparkles } from "lucide-react";
import { useJoinWaitlist } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  source?: string;
}

export function WaitlistModal({ isOpen, onClose, source = "hero" }: WaitlistModalProps) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { mutate: joinWaitlist, isPending } = useJoinWaitlist({
    mutation: {
      onSuccess: () => {
        setSuccess(true);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setErrorMsg(null);
    joinWaitlist({ data: { email, name: name || undefined, source } });
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSuccess(false);
      setEmail("");
      setName("");
      setErrorMsg(null);
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80]"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-w-md bg-background border border-border/50 rounded-3xl shadow-2xl overflow-hidden">
              {/* Header gradient bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-violet-500 via-primary to-amber-500" />

              <div className="p-8">
                {/* Close */}
                <button
                  onClick={handleClose}
                  className="absolute top-6 right-6 p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>

                <AnimatePresence mode="wait">
                  {success ? (
                    /* ── Success state ── */
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center py-4"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                        className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center mx-auto mb-5"
                      >
                        <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                      </motion.div>
                      <h3 className="text-2xl font-bold mb-2">You're on the list!</h3>
                      <p className="text-muted-foreground mb-6">
                        We'll email you at <span className="font-semibold text-foreground">{email}</span> the moment
                        we launch. You'll be among the first to get access.
                      </p>
                      <Button onClick={handleClose} className="rounded-xl px-8">
                        Back to site
                      </Button>
                    </motion.div>
                  ) : (
                    /* ── Form state ── */
                    <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <div className="flex items-center gap-2 mb-1">
                        <Sparkles className="w-5 h-5 text-primary" />
                        <span className="text-xs font-bold uppercase tracking-widest text-primary">Early Access</span>
                      </div>
                      <h3 className="text-2xl font-bold mb-2 mt-1">Get notified first.</h3>
                      <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                        Join the waitlist and be first in line when we launch. Early access members get{" "}
                        <span className="font-semibold text-foreground">20% off</span> and exclusive bonuses.
                      </p>

                      <form onSubmit={handleSubmit} className="space-y-3">
                        <div>
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="First name (optional)"
                            className="w-full h-11 px-4 rounded-xl border border-border/60 bg-muted/30 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                            disabled={isPending}
                          />
                        </div>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/60" />
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="your@email.com"
                            required
                            className="w-full h-11 pl-11 pr-4 rounded-xl border border-border/60 bg-muted/30 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                            disabled={isPending}
                          />
                        </div>

                        {errorMsg && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`text-sm px-3 py-2 rounded-lg ${
                              errorMsg.includes("already")
                                ? "text-amber-600 bg-amber-500/10 border border-amber-500/20"
                                : "text-destructive bg-destructive/10 border border-destructive/20"
                            }`}
                          >
                            {errorMsg}
                          </motion.p>
                        )}

                        <Button
                          type="submit"
                          disabled={isPending || !email}
                          className="w-full h-11 rounded-xl font-semibold gap-2 bg-primary hover:bg-primary/90"
                        >
                          {isPending ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" /> Joining…
                            </>
                          ) : (
                            <>
                              Join the waitlist <ArrowRight className="w-4 h-4" />
                            </>
                          )}
                        </Button>
                      </form>

                      <p className="text-xs text-center text-muted-foreground/60 mt-4">
                        No spam. Unsubscribe any time.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
