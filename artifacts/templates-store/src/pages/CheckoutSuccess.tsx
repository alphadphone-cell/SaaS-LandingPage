import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLocation, Link } from "wouter";
import { CheckCircle2, Loader2, PartyPopper, ArrowLeft, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Order {
  id: string;
  email: string;
  total: number;
  status: string;
  items: { productId: string; quantity: number; price: number }[];
}

export default function CheckoutSuccess() {
  const [location] = useLocation();
  const params = new URLSearchParams(window.location.search);
  const sessionId = params.get("session_id");

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setError("No session ID found.");
      setLoading(false);
      return;
    }

    fetch(`/api/stripe/verify?session_id=${sessionId}`)
      .then(async r => {
        if (!r.ok) throw new Error("Payment verification failed");
        return r.json();
      })
      .then(data => {
        setOrder(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message ?? "Something went wrong.");
        setLoading(false);
      });
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-4 text-muted-foreground"
          >
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
            <p>Confirming your payment…</p>
          </motion.div>
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertCircle className="w-10 h-10 text-destructive" />
            </div>
            <div>
              <h1 className="text-2xl font-bold mb-2">Something went wrong</h1>
              <p className="text-muted-foreground text-sm">{error}</p>
            </div>
            <Link href="/">
              <Button variant="outline" className="rounded-xl gap-2">
                <ArrowLeft className="w-4 h-4" /> Back to store
              </Button>
            </Link>
          </motion.div>
        )}

        {!loading && order && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="flex flex-col items-center gap-6"
          >
            {/* Success icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
              className="w-24 h-24 rounded-full bg-emerald-500/15 flex items-center justify-center"
            >
              <PartyPopper className="w-12 h-12 text-emerald-500" />
            </motion.div>

            <div>
              <h1 className="text-3xl font-black mb-2">You're in!</h1>
              <p className="text-muted-foreground leading-relaxed">
                Payment confirmed. Check{" "}
                <span className="font-semibold text-foreground">{order.email}</span>{" "}
                for your download links and setup guides.
              </p>
            </div>

            {/* Order summary */}
            <div className="w-full bg-muted/20 border border-border/40 rounded-2xl p-5 text-left space-y-3">
              <div className="flex justify-between items-center border-b border-border/40 pb-3">
                <span className="text-sm font-semibold text-muted-foreground">Order confirmed</span>
                <span className="text-xs font-mono text-muted-foreground/60">
                  #{order.id.slice(0, 8).toUpperCase()}
                </span>
              </div>
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-muted-foreground capitalize">
                    {item.productId.replace(/-/g, " ")} ×{item.quantity}
                  </span>
                  <span className="font-semibold">${item.price * item.quantity}</span>
                </div>
              ))}
              <div className="border-t border-border/40 pt-3 flex justify-between font-bold">
                <span>Total paid</span>
                <span className="text-emerald-500">${order.total}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <Link href="/" className="flex-1">
                <Button variant="outline" className="w-full rounded-xl gap-2">
                  <ArrowLeft className="w-4 h-4" /> Back to store
                </Button>
              </Link>
              <div className="flex-1">
                <CheckCircle2 className="w-4 h-4 inline mr-1.5 text-emerald-500" />
                <span className="text-sm text-muted-foreground">Lifetime access granted</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
