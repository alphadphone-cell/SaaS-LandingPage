import { useState, useEffect, useRef } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

type CursorState = "default" | "hover" | "click";

const ROTATE_TEXT = "EXPLORE • FLOWKIT • EXPLORE • FLOWKIT • ";

function RotatingText({ visible }: { visible: boolean }) {
  const chars = ROTATE_TEXT.split("");
  const radius = 28;
  const total = chars.length;

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      initial={{ opacity: 0, rotate: 0 }}
      animate={{
        opacity: visible ? 1 : 0,
        rotate: visible ? 360 : 0,
      }}
      transition={{
        opacity: { duration: 0.2 },
        rotate: { duration: 8, repeat: Infinity, ease: "linear" },
      }}
      style={{ width: 80, height: 80 }}
    >
      <svg width={80} height={80} viewBox="0 0 80 80">
        {chars.map((char, i) => {
          const angle = (i / total) * 2 * Math.PI - Math.PI / 2;
          const x = 40 + radius * Math.cos(angle);
          const y = 40 + radius * Math.sin(angle);
          const rotate = (i / total) * 360;
          return (
            <text
              key={i}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="6.5"
              fontWeight="600"
              letterSpacing="0"
              fill="hsl(38 92% 50%)"
              transform={`rotate(${rotate}, ${x}, ${y})`}
              style={{ fontFamily: "inherit" }}
            >
              {char}
            </text>
          );
        })}
      </svg>
    </motion.div>
  );
}

export function CustomCursor() {
  const [state, setState] = useState<CursorState>("default");
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);

  // Spotlight circle — loose, dreamy lag
  const spotX = useSpring(rawX, { stiffness: 90, damping: 18, mass: 1 });
  const spotY = useSpring(rawY, { stiffness: 90, damping: 18, mass: 1 });

  // Crosshair dot — tight, precise
  const dotX = useSpring(rawX, { stiffness: 800, damping: 38, mass: 0.25 });
  const dotY = useSpring(rawY, { stiffness: 800, damping: 38, mass: 0.25 });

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
        el.closest("a") ||
        el.closest("button") ||
        el.closest("[role='button']");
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
      {/* Spotlight blob — large, soft, trailing */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          x: spotX,
          y: spotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            width: isHover ? 80 : isClick ? 48 : 56,
            height: isHover ? 80 : isClick ? 48 : 56,
            opacity: isClick ? 0.55 : 0.12,
          }}
          transition={{ type: "spring", stiffness: 200, damping: 22 }}
          style={{
            borderRadius: "50%",
            background: isHover
              ? "radial-gradient(circle, hsl(38 92% 50%), transparent 70%)"
              : "radial-gradient(circle, hsl(262 83% 70%), transparent 70%)",
          }}
        />
        {/* Rotating text ring — appears on hover */}
        <div
          className="absolute"
          style={{
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <RotatingText visible={isHover} />
        </div>
      </motion.div>

      {/* Precise crosshair dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            width: isHover ? 4 : isClick ? 8 : 4,
            height: isHover ? 4 : isClick ? 8 : 4,
            opacity: isHover ? 0 : 1,
            backgroundColor: isClick
              ? "hsl(38 92% 60%)"
              : "hsl(0 0% 100%)",
          }}
          transition={{ type: "spring", stiffness: 500, damping: 28 }}
          style={{ borderRadius: "50%" }}
        />
      </motion.div>
    </>
  );
}
