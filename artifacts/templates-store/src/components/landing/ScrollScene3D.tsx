import { useRef, useMemo, Suspense, useState, Component, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars, Float, MeshDistortMaterial, Sphere } from "@react-three/drei";
import * as THREE from "three";

// ─── Helpers ────────────────────────────────────────────────────────────────

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

// ─── Floating product shape ──────────────────────────────────────────────────

function ProductShape({
  position,
  color,
  shape,
  delay = 0,
  scrollProgress,
}: {
  position: [number, number, number];
  color: string;
  shape: "icosahedron" | "torus" | "sphere" | "octahedron";
  delay?: number;
  scrollProgress: React.MutableRefObject<number>;
}) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const [baseY] = useState(position[1]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime + delay;
    const p = scrollProgress.current;
    meshRef.current.position.y = baseY + Math.sin(t * 0.6) * 0.18;
    meshRef.current.position.z = position[2] + p * 4;
    meshRef.current.position.x = position[0] + Math.sin(p * Math.PI) * 0.5;
    meshRef.current.rotation.x = t * 0.15 + p * Math.PI;
    meshRef.current.rotation.y = t * 0.22 + p * Math.PI * 0.5;
    const opacity = Math.max(0, 1 - p * 1.4);
    (meshRef.current.material as THREE.MeshStandardMaterial).opacity = opacity;
  });

  const col = useMemo(() => new THREE.Color(color), [color]);

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
      <mesh ref={meshRef} position={position} castShadow>
        {shape === "icosahedron" && <icosahedronGeometry args={[0.72, 1]} />}
        {shape === "torus" && <torusGeometry args={[0.55, 0.2, 14, 60]} />}
        {shape === "sphere" && <sphereGeometry args={[0.6, 32, 32]} />}
        {shape === "octahedron" && <octahedronGeometry args={[0.75, 0]} />}
        <meshStandardMaterial
          color={col}
          metalness={0.9}
          roughness={0.08}
          transparent
          opacity={0.9}
          emissive={col}
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

// ─── Animated ring portals ───────────────────────────────────────────────────

function Ring({
  radius,
  color,
  speed,
  scrollProgress,
  zOffset = 0,
}: {
  radius: number;
  color: string;
  speed: number;
  scrollProgress: React.MutableRefObject<number>;
  zOffset?: number;
}) {
  const ref = useRef<THREE.Mesh>(null!);
  const col = useMemo(() => new THREE.Color(color), [color]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = state.clock.elapsedTime * speed;
    const p = scrollProgress.current;
    ref.current.scale.setScalar(1 + p * 0.6);
    (ref.current.material as THREE.MeshStandardMaterial).opacity =
      Math.max(0, 0.55 - p * 0.8);
  });

  return (
    <mesh ref={ref} position={[0, 0, zOffset]}>
      <torusGeometry args={[radius, 0.03, 16, 140]} />
      <meshStandardMaterial
        color={col}
        emissive={col}
        emissiveIntensity={2}
        metalness={1}
        roughness={0}
        transparent
        opacity={0.55}
      />
    </mesh>
  );
}

// ─── Particles ───────────────────────────────────────────────────────────────

function Particles({ count = 220 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!);
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const violet = new THREE.Color("#7c3aed");
    const amber = new THREE.Color("#f59e0b");
    const white = new THREE.Color("#e0d7ff");
    const palette = [violet, amber, white, violet];
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16;
      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, colors };
  }, [count]);

  useFrame((s) => {
    if (!ref.current) return;
    ref.current.rotation.y = s.clock.elapsedTime * 0.012;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} vertexColors transparent opacity={0.75} sizeAttenuation />
    </points>
  );
}

// ─── Center distortion orb ───────────────────────────────────────────────────

function CentralOrb({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!ref.current) return;
    const p = scrollProgress.current;
    ref.current.scale.setScalar(1 + p * 0.8);
    (ref.current.material as any).distort = 0.4 + p * 0.3;
    ref.current.position.z = 1 - p * 2;
  });

  return (
    <Sphere ref={ref} args={[0.9, 64, 64]} position={[0, 0, 1]}>
      <MeshDistortMaterial
        color="#2e1065"
        emissive="#4c1d95"
        emissiveIntensity={0.9}
        metalness={0.95}
        roughness={0.05}
        distort={0.4}
        speed={2.5}
        transparent
        opacity={0.9}
      />
    </Sphere>
  );
}

// ─── Camera rig ──────────────────────────────────────────────────────────────

function CameraRig({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  const { camera } = useThree();

  useFrame(() => {
    const p = easeInOut(scrollProgress.current);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 8 - p * 9, 0.08);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -p * 0.5, 0.06);
    camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, p * 0.08, 0.05);
  });

  return null;
}

// ─── Full scene ──────────────────────────────────────────────────────────────

function SceneContents({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  const shapes: Array<{
    pos: [number, number, number];
    color: string;
    shape: "icosahedron" | "torus" | "sphere" | "octahedron";
    delay: number;
  }> = [
    { pos: [-3.8, 1.4, -0.5], color: "#7c3aed", shape: "icosahedron", delay: 0 },
    { pos: [3.5, -1.0, -1.2], color: "#f59e0b", shape: "torus", delay: 1.8 },
    { pos: [-2.6, -1.8, -2.5], color: "#8b5cf6", shape: "sphere", delay: 3.2 },
    { pos: [4.2, 2.2, -3.8], color: "#d97706", shape: "octahedron", delay: 5.0 },
  ];

  return (
    <>
      <CameraRig scrollProgress={scrollProgress} />
      <ambientLight intensity={0.15} />
      <pointLight position={[-6, 6, 5]} intensity={3} color="#7c3aed" decay={1.5} />
      <pointLight position={[6, -4, 3]} intensity={2} color="#f59e0b" decay={1.5} />
      <pointLight position={[0, 0, 7]} intensity={1} color="#ffffff" />

      <Stars radius={80} depth={60} count={4000} factor={3} saturation={0.2} fade speed={0.4} />
      <Particles count={220} />

      <Ring radius={3.2} color="#7c3aed" speed={0.06} scrollProgress={scrollProgress} zOffset={-3} />
      <Ring radius={4.4} color="#f59e0b" speed={-0.04} scrollProgress={scrollProgress} zOffset={-3.5} />
      <Ring radius={1.9} color="#a78bfa" speed={0.1} scrollProgress={scrollProgress} zOffset={-2} />

      {shapes.map((s, i) => (
        <ProductShape
          key={i}
          position={s.pos}
          color={s.color}
          shape={s.shape}
          delay={s.delay}
          scrollProgress={scrollProgress}
        />
      ))}

      <CentralOrb scrollProgress={scrollProgress} />
    </>
  );
}

// ─── CSS-only Aurora fallback (when WebGL unavailable) ───────────────────────

function AuroraFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="hero-glow" style={{ width: "900px", height: "900px", top: "-200px", left: "50%", transform: "translateX(-50%)" }} />
      <div
        className="absolute rounded-full opacity-20 blur-[80px] animate-blob"
        style={{
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, #7c3aed, transparent)",
          top: "10%",
          left: "-10%",
          animationDelay: "0s",
          animationDuration: "12s",
        }}
      />
      <div
        className="absolute rounded-full opacity-15 blur-[100px] animate-blob"
        style={{
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, #f59e0b, transparent)",
          bottom: "5%",
          right: "-5%",
          animationDelay: "4s",
          animationDuration: "14s",
        }}
      />
      <div
        className="absolute rounded-full opacity-10 blur-[120px] animate-blob"
        style={{
          width: "700px",
          height: "700px",
          background: "radial-gradient(circle, #4c1d95, transparent)",
          top: "30%",
          right: "15%",
          animationDelay: "2s",
          animationDuration: "16s",
        }}
      />
    </div>
  );
}

// ─── Error Boundary ──────────────────────────────────────────────────────────

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// ─── WebGL detection ─────────────────────────────────────────────────────────

function checkWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const ctx =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return !!ctx;
  } catch {
    return false;
  }
}

// ─── Public component ─────────────────────────────────────────────────────────

interface ScrollScene3DProps {
  scrollProgress: React.MutableRefObject<number>;
  videoSrc?: string;
}

export function ScrollScene3D({ scrollProgress, videoSrc }: ScrollScene3DProps) {
  const [webglAvailable] = useState(() => checkWebGL());

  return (
    <div className="absolute inset-0 w-full h-full" aria-hidden="true">
      {videoSrc && (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-[0.14] pointer-events-none"
          style={{ zIndex: 0 }}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}

      {webglAvailable ? (
        <WebGLErrorBoundary fallback={<AuroraFallback />}>
          <Canvas
            camera={{ position: [0, 0, 8], fov: 60, near: 0.1, far: 200 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
              failIfMajorPerformanceCaveat: false,
            }}
            dpr={[1, Math.min(1.5, window.devicePixelRatio)]}
            style={{ background: "transparent", position: "absolute", inset: 0 }}
            onCreated={({ gl }) => {
              gl.setClearColor(0x000000, 0);
            }}
          >
            <Suspense fallback={null}>
              <SceneContents scrollProgress={scrollProgress} />
            </Suspense>
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        <AuroraFallback />
      )}
    </div>
  );
}
