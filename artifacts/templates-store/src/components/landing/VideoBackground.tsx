import { useRef, useEffect } from "react";
import { motion } from "framer-motion";

interface VideoBackgroundProps {
  src: string;
  className?: string;
  overlay?: string;
  blur?: number;
}

export function VideoBackground({
  src,
  className = "",
  overlay = "from-background/80 via-background/50 to-background/80",
  blur = 0,
}: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.play().catch(() => {});
  }, []);

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} style={{ zIndex: 0 }}>
      <motion.video
        ref={videoRef}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: blur > 0 ? `blur(${blur}px)` : undefined }}
      >
        <source src={src} type="video/mp4" />
      </motion.video>
      {/* Gradient overlay for readability */}
      <div className={`absolute inset-0 bg-gradient-to-b ${overlay}`} />
      {/* Noise grain */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
