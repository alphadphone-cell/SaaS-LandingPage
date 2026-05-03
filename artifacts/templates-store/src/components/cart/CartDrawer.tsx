import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, Sparkles, Lock } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty, addItem, totalItems, totalPrice } = useCart();

  const showBundleNudge =
    items.length > 0 &&
    items.length < 4 &&
    !items.find(i => i.id === "bundle");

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
            onClick={closeCart}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm z-[60]"
            aria-hidden="true"
          />

          {/* Drawer panel */}
          <motion.div
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 38 }}
            className="fixed top-0 right-0 h-full w-full max-w-[420px] z-[70] flex flex-col bg-background border-l border-border/50 shadow-2xl"
            role="dialog"
            aria-label="Shopping cart"
          >
            {/* ── Header ── */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border/50 shrink-0">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <span className="font-bold text-lg">Your Cart</span>
                <AnimatePresence mode="popLayout">
                  {totalItems > 0 && (
                    <motion.span
                      key={totalItems}
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className="px-2 py-0.5 bg-primary text-primary-foreground text-xs font-bold rounded-full min-w-[22px] text-center"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <button
                onClick={closeCart}
                className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* ── Body ── */}
            {items.length === 0 ? (
              /* Empty state */
              <div className="flex-1 flex flex-col items-center justify-center gap-6 px-8 text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1, type: "spring" }}
                  className="w-24 h-24 rounded-full bg-muted/50 flex items-center justify-center"
                >
                  <ShoppingBag className="w-12 h-12 text-muted-foreground/30" />
                </motion.div>
                <motion.div
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.18 }}
                >
                  <p className="font-bold text-xl mb-2">Nothing here yet</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Pick a template from the Products section and start building your productivity stack.
                  </p>
                </motion.div>
                <Button
                  onClick={closeCart}
                  variant="outline"
                  className="rounded-xl px-6"
                >
                  Browse Templates
                </Button>
              </div>
            ) : (
              <>
                {/* ── Items list ── */}
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
                  <AnimatePresence initial={false}>
                    {items.map(item => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30, height: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0 }}
                        transition={{ type: "spring", stiffness: 260, damping: 26 }}
                        className="flex gap-3 items-center p-3 rounded-2xl bg-muted/20 border border-border/40 group"
                      >
                        {/* Thumbnail */}
                        <div
                          className="w-[60px] h-[60px] rounded-xl overflow-hidden shrink-0 border border-border/30"
                          style={{ boxShadow: `0 0 14px rgba(${item.accentRgb},0.22)` }}
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Info + qty */}
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm leading-tight truncate mb-0.5">{item.name}</p>
                          <p className="font-bold text-primary text-sm">${item.price}</p>
                          {/* Qty stepper */}
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => updateQty(item.id, -1)}
                              className="w-6 h-6 rounded-full bg-muted/80 flex items-center justify-center hover:bg-muted transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-sm font-bold w-5 text-center tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, +1)}
                              className="w-6 h-6 rounded-full bg-muted/80 flex items-center justify-center hover:bg-muted transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        {/* Line total + remove */}
                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <span className="font-semibold text-sm">${item.price * item.quantity}</span>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-1.5 rounded-lg text-muted-foreground/50 hover:text-destructive hover:bg-destructive/10 transition-colors opacity-0 group-hover:opacity-100"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Bundle upsell nudge */}
                  <AnimatePresence>
                    {showBundleNudge && (
                      <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        onClick={() => addItem({
                          id: "bundle",
                          name: "The Master Bundle",
                          price: 99,
                          image: "/images/products/life-os.png",
                          accentRgb: "139,92,246",
                        })}
                        className="w-full text-left p-4 rounded-2xl border border-primary/30 bg-primary/5 hover:bg-primary/10 transition-colors flex items-start gap-3 group"
                      >
                        <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            Upgrade to the Bundle — Save $42
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            All 4 templates for $99 instead of $141. Click to swap.
                          </p>
                        </div>
                        <span className="ml-auto text-xs font-bold text-primary shrink-0 self-center group-hover:underline">
                          Add →
                        </span>
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>

                {/* ── Footer ── */}
                <div className="px-5 py-5 border-t border-border/50 shrink-0 bg-background space-y-4">
                  {/* Subtotal row */}
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground text-sm">
                      Subtotal · {totalItems} item{totalItems !== 1 ? "s" : ""}
                    </span>
                    <motion.span
                      key={totalPrice}
                      initial={{ y: -6, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="font-extrabold text-2xl"
                    >
                      ${totalPrice}
                    </motion.span>
                  </div>

                  {/* Checkout CTA */}
                  <Button className="w-full rounded-xl h-12 text-base font-semibold bg-primary hover:bg-primary/90 gap-2">
                    Checkout
                    <ArrowRight className="w-4 h-4" />
                  </Button>

                  {/* Trust line */}
                  <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground/70">
                    <Lock className="w-3 h-3" />
                    <span>Secure checkout · Lifetime access · Instant download</span>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
