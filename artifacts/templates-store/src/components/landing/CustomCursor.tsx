import { useState, useEffect } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

const TRAIL_COUNT = 10;

// Each node in the chain follows the previous with progressively looser springs
function makeSpringChain(count: number) {
  // We create these outside of any React hook so they're stable
  // Initialized far off-screen
  const xs = Array.from({ length: count + 1 }, () => useMotionValue(-400));
  const ys = Array.from({ length: count + 1 }, () => useMotionValue(-400));
  return { xs, ys };
}

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [isHover, setIsHover] = useState(false);
  const [isClick, setIsClick] = useState(false);

  // Index 0 = raw mouse position (no spring — set directly)
  // Indexes 1..TRAIL_COUNT = spring-connected chain
  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);

  // Build the full spring chain: each node follows the one before it
  // Higher stiffness = faster follow = shorter, tighter trail
  const springConfigs = Array.from({ length: TRAIL_COUNT }, (_, i) => {
    const t = i / (TRAIL_COUNT - 1); // 0 → 1
    return {
      stiffness: 520 - t * 160,   // 520 → 360  (was 180 → 70)
      damping: 32 - t * 6,         // 32 → 26    (was 22 → 14)
      mass: 0.2 + t * 0.2,         // 0.2 → 0.4  (was 0.4 → 1.0)
    };
  });

  // Head — follows mouse directly with a tighter spring
  const headX = useSpring(rawX, { stiffness: 900, damping: 44, mass: 0.15 });
  const headY = useSpring(rawY, { stiffness: 900, damping: 44, mass: 0.15 });

  // Trail chain — each follows the previous node
  // We must call all hooks unconditionally at the top level
  const t0x = useSpring(headX, springConfigs[0]);
  const t0y = useSpring(headY, springConfigs[0]);
  const t1x = useSpring(t0x, springConfigs[1]);
  const t1y = useSpring(t0y, springConfigs[1]);
  const t2x = useSpring(t1x, springConfigs[2]);
  const t2y = useSpring(t1y, springConfigs[2]);
  const t3x = useSpring(t2x, springConfigs[3]);
  const t3y = useSpring(t2y, springConfigs[3]);
  const t4x = useSpring(t3x, springConfigs[4]);
  const t4y = useSpring(t3y, springConfigs[4]);
  const t5x = useSpring(t4x, springConfigs[5]);
  const t5y = useSpring(t4y, springConfigs[5]);
  const t6x = useSpring(t5x, springConfigs[6]);
  const t6y = useSpring(t5y, springConfigs[6]);
  const t7x = useSpring(t6x, springConfigs[7]);
  const t7y = useSpring(t6y, springConfigs[7]);
  const t8x = useSpring(t7x, springConfigs[8]);
  const t8y = useSpring(t7y, springConfigs[8]);
  const t9x = useSpring(t8x, springConfigs[9]);
  const t9y = useSpring(t8y, springConfigs[9]);

  const trailXs = [t0x, t1x, t2x, t3x, t4x, t5x, t6x, t7x, t8x, t9x];
  const trailYs = [t0y, t1y, t2y, t3y, t4y, t5y, t6y, t7y, t8y, t9y];

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      setIsHover(
        !!(
          el.tagName === "A" ||
          el.tagName === "BUTTON" ||
          el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.closest("a") ||
          el.closest("button") ||
          el.closest("[role='button']")
        )
      );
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
    };
  }, [visible, rawX, rawY]);

  if (!visible) return null;

  return (
    <>
      {/* Spring-chained trail nodes — rendered back to front */}
      {trailXs.map((x, i) => {
        const progress = (i + 1) / TRAIL_COUNT; // 0.1 → 1.0 (tail → head)
        const size = 3 + progress * 5;           // 3px (tail) → 8px (near head)
        const opacity = 0.12 + progress * 0.45;  // faint tail, brighter near head

        const violetL = Math.round(55 + progress * 20);
        const amberColor = `hsl(38 92% ${Math.round(45 + progress * 20)}%)`;
        const violetColor = `hsl(262 83% ${violetL}%)`;
        const color = isHover ? amberColor : violetColor;

        return (
          <motion.div
            key={i}
            className="fixed top-0 left-0 pointer-events-none rounded-full"
            style={{
              x,
              y: trailYs[i],
              translateX: "-50%",
              translateY: "-50%",
              width: size,
              height: size,
              background: color,
              opacity,
              filter: `blur(${(1 - progress) * 2.5}px)`,
              zIndex: 9990 + i,
              boxShadow: progress > 0.6
                ? `0 0 ${Math.round(progress * 8)}px ${isHover ? "hsl(38 92% 50% / 0.4)" : "hsl(262 83% 70% / 0.35)"}`
                : "none",
            }}
          />
        );
      })}

      {/* Main head — diamond shape */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: headX,
          y: headY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            rotate: isClick ? 0 : 45,
            scale: isClick ? 0.65 : isHover ? 1.5 : 1,
            width: isHover ? 16 : 12,
            height: isHover ? 16 : 12,
            backgroundColor: isHover
              ? "hsl(38 92% 55%)"
              : isClick
              ? "hsl(262 83% 82%)"
              : "hsl(0 0% 97%)",
            boxShadow: isHover
              ? "0 0 18px 5px hsl(38 92% 50% / 0.65)"
              : "0 0 10px 3px hsl(262 83% 70% / 0.5)",
          }}
          transition={{ type: "spring", stiffness: 380, damping: 22 }}
          style={{ borderRadius: "3px" }}
        />
      </motion.div>
    </>
  );
}
