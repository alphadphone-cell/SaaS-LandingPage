import { useState, useEffect } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [isHover, setIsHover] = useState(false);
  const [isClick, setIsClick] = useState(false);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);

  const headX = useSpring(rawX, { stiffness: 900, damping: 44, mass: 0.15 });
  const headY = useSpring(rawY, { stiffness: 900, damping: 44, mass: 0.15 });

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
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999]"
      style={{ x: headX, y: headY, translateX: "-50%", translateY: "-50%" }}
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
  );
}
