import { useState, useEffect, useRef } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

type CursorState = "default" | "hover" | "click";

export function CustomCursor() {
  const [state, setState] = useState<CursorState>("default");
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Main dot — snappy, follows mouse exactly
  const dotX = useSpring(rawX, { stiffness: 900, damping: 40, mass: 0.3 });
  const dotY = useSpring(rawY, { stiffness: 900, damping: 40, mass: 0.3 });

  // Ring — lags behind for the trailing feel
  const ringX = useSpring(rawX, { stiffness: 160, damping: 22, mass: 0.8 });
  const ringY = useSpring(rawY, { stiffness: 160, damping: 22, mass: 0.8 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const interactive =
        el.tagName === "A" ||
        el.tagName === "BUTTON" ||
        el.tagName === "INPUT" ||
        el.tagName === "TEXTAREA" ||
        el.tagName === "SELECT" ||
        el.closest("a") ||
        el.closest("button") ||
        el.closest("[role='button']") ||
        el.closest("input") ||
        el.dataset.cursor === "hover";
      setState(interactive ? "hover" : "default");
    };

    const onDown = () => setState("click");
    const onUp = () => setState((s) => (s === "click" ? "default" : s));
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, [visible, rawX, rawY]);

  if (!visible) return null;

  const isHover = state === "hover";
  const isClick = state === "click";

  return (
    <>
      {/* Outer trailing ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div
          animate={{
            width: isHover ? 44 : isClick ? 20 : 36,
            height: isHover ? 44 : isClick ? 20 : 36,
            opacity: isClick ? 0.4 : 0.7,
            borderColor: isHover
              ? "hsl(38 92% 50% / 0.8)"
              : "hsl(262 83% 75% / 0.6)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          style={{
            borderRadius: "50%",
            border: "1.5px solid",
            backdropFilter: "blur(0px)",
          }}
        />
      </motion.div>

      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div
          animate={{
            width: isHover ? 6 : isClick ? 10 : 5,
            height: isHover ? 6 : isClick ? 10 : 5,
            opacity: isClick ? 0.6 : 1,
            backgroundColor: isHover
              ? "hsl(38 92% 50%)"
              : "hsl(262 83% 78%)",
            boxShadow: isHover
              ? "0 0 12px 2px hsl(38 92% 50% / 0.6)"
              : "0 0 8px 1px hsl(262 83% 78% / 0.5)",
          }}
          transition={{ type: "spring", stiffness: 500, damping: 28 }}
          style={{ borderRadius: "50%" }}
        />
      </motion.div>

      {/* Hover label ghost ring (subtle second ring on hover) */}
      {isHover && (
        <motion.div
          className="fixed top-0 left-0 pointer-events-none z-[9998]"
          style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
          initial={{ width: 56, height: 56, opacity: 0 }}
          animate={{ width: 64, height: 64, opacity: 0.18 }}
          exit={{ opacity: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              border: "1px solid hsl(38 92% 50% / 0.5)",
            }}
          />
        </motion.div>
      )}
    </>
  );
}
