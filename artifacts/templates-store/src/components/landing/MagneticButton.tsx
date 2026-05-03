import { useRef, useState, type ReactNode } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  strength?: number;   // how far the button travels (px), default 18
  radius?: number;     // proximity zone (px beyond border), default 80
  className?: string;
}

export function MagneticButton({
  children,
  strength = 18,
  radius = 80,
  className = "",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isNear, setIsNear] = useState(false);

  const rawX = useRef(0);
  const rawY = useRef(0);

  const springConfig = { stiffness: 220, damping: 20, mass: 0.6 };

  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  // Subtle inner text drift — slightly more than the outer shell
  const innerX = useTransform(x, (v) => v * 0.35);
  const innerY = useTransform(y, (v) => v * 0.35);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    const maxDist = Math.max(rect.width, rect.height) / 2 + radius;

    if (dist < maxDist) {
      const pull = 1 - dist / maxDist;
      x.set(dx * pull * (strength / 18));
      y.set(dy * pull * (strength / 18));
      setIsNear(true);
    } else {
      x.set(0);
      y.set(0);
      setIsNear(false);
    }
  };

  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsNear(false);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ x, y, display: "inline-flex", position: "relative" }}
      className={className}
    >
      {/* Glow halo that appears when near */}
      <motion.div
        animate={{ opacity: isNear ? 1 : 0, scale: isNear ? 1 : 0.7 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsl(262 83% 58% / 0.25) 0%, transparent 70%)",
          transform: "scale(1.6)",
          zIndex: -1,
        }}
      />

      {/* Inner content drifts slightly more for a parallax feel */}
      <motion.div style={{ x: innerX, y: innerY }} className="w-full">
        {children}
      </motion.div>
    </motion.div>
  );
}
