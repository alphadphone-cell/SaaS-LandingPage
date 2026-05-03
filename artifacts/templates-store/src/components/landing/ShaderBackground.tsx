import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;

uniform float u_time;
uniform vec2  u_resolution;

// ── cheap hash noise (no simplex needed for blob displacement) ─────────────
float hash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1,0)), f.x),
    mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x),
    f.y
  );
}

// ── gaussian blob: returns intensity at uv given blob center & sharpness ──
float blob(vec2 uv, vec2 center, float sharpness) {
  vec2 d = uv - center;
  return exp(-dot(d, d) * sharpness);
}

void main() {
  vec2 uv  = gl_FragCoord.xy / u_resolution;
  float t  = u_time * 0.07;

  // ── animated blob positions (slow drift with noise) ────────────────────
  float n1 = noise2(uv * 2.8 + t * 0.4);
  float n2 = noise2(uv * 1.9 + t * 0.25 + vec2(5.3, 2.1));
  float nDisp = noise2(vec2(t * 0.12, t * 0.09)) * 0.10;

  // violet blob — top-center, slow drift
  vec2 vBlobPos = vec2(0.50 + sin(t * 0.53) * 0.18, 0.08 + cos(t * 0.41) * 0.06);
  float vBlob   = blob(uv, vBlobPos + nDisp, 5.5);

  // second violet — left mid
  vec2 v2Pos  = vec2(0.15 + cos(t * 0.37) * 0.10, 0.38 + sin(t * 0.44) * 0.12);
  float vBlob2 = blob(uv, v2Pos, 6.8);

  // amber blob — lower-right
  vec2 aBlobPos = vec2(0.82 + sin(t * 0.29) * 0.08, 0.80 + cos(t * 0.51) * 0.07);
  float aBlob   = blob(uv, aBlobPos + nDisp * 0.7, 7.0);

  // rose pocket — mid-right
  vec2 rBlobPos = vec2(0.72 + cos(t * 0.46) * 0.10, 0.44 + sin(t * 0.38) * 0.10);
  float rBlob   = blob(uv, rBlobPos, 9.5);

  // teal accent — bottom-left
  vec2 tBlobPos = vec2(0.12 + sin(t * 0.55) * 0.07, 0.80 + cos(t * 0.33) * 0.06);
  float tBlob   = blob(uv, tBlobPos, 10.0);

  // ── noise-modulated aurora band (horizontal sway) ─────────────────────
  float aurora = smoothstep(0.55, 0.0, abs(uv.y - 0.3 - sin(t * 0.3 + uv.x * 3.14) * 0.07));
  aurora *= n2 * 0.5 + 0.3;

  // ── combine on pure black base ─────────────────────────────────────────
  vec3 col = vec3(0.010, 0.006, 0.028); // near-black deep indigo

  col += vec3(0.40, 0.06, 0.95) * vBlob  * 0.70;   // violet core
  col += vec3(0.22, 0.04, 0.72) * vBlob2 * 0.55;   // violet wing
  col += vec3(0.68, 0.26, 0.02) * aBlob  * 0.60;   // amber
  col += vec3(0.62, 0.06, 0.60) * rBlob  * 0.40;   // rose
  col += vec3(0.04, 0.42, 0.55) * tBlob  * 0.35;   // teal
  col += vec3(0.35, 0.06, 0.82) * aurora * 0.28;   // aurora band

  // ── subtle noise texture on top (grain feel) ─────────────────────────
  float grain = (n1 - 0.5) * 0.04;
  col += grain;

  // ── heavy vignette — corners & edges pitch black ─────────────────────
  vec2 vc   = uv - 0.5;
  float vign = 1.0 - dot(vc, vc) * 2.5;
  col *= clamp(vign, 0.0, 1.0);

  // ── hard dark ceiling: never exceeds 38% grey equivalent ─────────────
  col = clamp(col, 0.0, 0.38);

  gl_FragColor = vec4(col, 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn("Shader compile error:", gl.getShaderInfoLog(shader));
  }
  return shader;
}

export function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl") as WebGLRenderingContext | null;
    if (!gl) return;

    // ── Program
    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vert);
    gl.attachShader(prog, frag);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    // ── Full-screen quad
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(prog, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes  = gl.getUniformLocation(prog, "u_resolution");

    // ── Resize
    let w = 0, h = 0;
    const resize = () => {
      // Render at half-res for performance; CSS stretches it
      w = Math.floor(window.innerWidth  * 0.5);
      h = Math.floor(window.innerHeight * 0.5);
      canvas.width  = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    };
    resize();
    window.addEventListener("resize", resize);

    // ── Render loop
    let raf = 0;
    let lost = false;
    const start = performance.now();

    const render = () => {
      if (lost) return;
      gl.useProgram(prog);
      gl.uniform1f(uTime, (performance.now() - start) / 1000);
      gl.uniform2f(uRes, w, h);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      lost = true;
      cancelAnimationFrame(raf);
    };
    const onContextRestored = () => {
      lost = false;
      raf = requestAnimationFrame(render);
    };

    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      gl.deleteProgram(prog);
      gl.deleteBuffer(buf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        imageRendering: "auto",
        pointerEvents: "none",
      }}
    />
  );
}
