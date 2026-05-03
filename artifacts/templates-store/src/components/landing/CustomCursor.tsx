import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useSpring, useMotionValue, AnimatePresence } from "framer-motion";

interface TrailDot {
  id: number;
  x: number;
  y: number;
}

const TRAIL_LENGTH = 10;
let trailId = 0;

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [isHover, setIsHover] = useState(false);
  const [isClick, setIsClick] = useState(false);
  const [trail, setTrail] = useState<TrailDot[]>([]);
  const frameRef = useRef<number>(0);
  const posRef = useRef({ x: -200, y: -200 });

  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);

  const cursorX = useSpring(rawX, { stiffness: 600, damping: 35, mass: 0.3 });
  const cursorY = useSpring(rawY, { stiffness: 600, damping: 35, mass: 0.3 });

  const addTrailDot = useCallback((x: number, y: number) => {
    setTrail((prev) => {
      const next = [...prev, { id: trailId++, x, y }];
      return next.slice(-TRAIL_LENGTH);
    });
  }, []);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let lastTrailX = -999;
    let lastTrailY = -999;

    const onMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      rawX.set(x);
      rawY.set(y);
      posRef.current = { x, y };
      if (!visible) setVisible(true);

      const dist = Math.hypot(x - lastTrailX, y - lastTrailY);
      if (dist > 12) {
        addTrailDot(x, y);
        lastTrailX = x;
        lastTrailY = y;
      }
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const interactive =
        el.tagName === "A" ||
        el.tagName === "BUTTON" ||
        el.tagName === "INPUT" ||
        el.tagName === "TEXTAREA" ||
        el.closest("a") ||
        el.closest("button") ||
        el.closest("[role='button']");
      setIsHover(!!interactive);
    };

    const onDown = () => setIsClick(true);
    const onUp = () => setIsClick(false);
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
      cancelAnimationFrame(frameRef.current);
    };
  }, [visible, rawX, rawY, addTrailDot]);

  if (!visible) return null;

  return (
    <>
      {/* Comet trail */}
      {trail.map((dot, i) => {
        const progress = (i + 1) / trail.length;
        const size = 3 + progress * 5;
        const opacity = progress * 0.55;
        const hue = isHover
          ? `hsl(38 92% ${50 + progress * 20}%)`
          : `hsl(${262 - i * 4} 83% ${60 + progress * 20}%)`;

        return (
          <motion.div
            key={dot.id}
            className="fixed top-0 left-0 pointer-events-none z-[9997] rounded-full"
            initial={{ opacity: opacity * 0.5, scale: 0.5 }}
            animate={{ opacity, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            style={{
              x: dot.x - size / 2,
              y: dot.y - size / 2,
              width: size,
              height: size,
              background: hue,
              filter: `blur(${(1 - progress) * 2}px)`,
            }}
            transition={{ duration: 0.4 }}
          />
        );
      })}

      {/* Main cursor — sharp diamond/circle */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            rotate: isClick ? 45 : isHover ? 45 : 0,
            scale: isClick ? 0.7 : isHover ? 1.4 : 1,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
          style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          {/* Diamond shape */}
          <motion.div
            animate={{
              width: isHover ? 18 : 14,
              height: isHover ? 18 : 14,
              background: isHover
                ? "hsl(38 92% 55%)"
                : isClick
                ? "hsl(262 83% 80%)"
                : "hsl(0 0% 100%)",
              boxShadow: isHover
                ? "0 0 16px 4px hsl(38 92% 50% / 0.7)"
                : "0 0 10px 2px hsl(262 83% 70% / 0.5)",
            }}
            transition={{ type: "spring", stiffness: 350, damping: 24 }}
            style={{
              borderRadius: "3px",
              transform: "rotate(45deg)",
            }}
          />
        </motion.div>
      </motion.div>
    </>
  );
}
