import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

// u_scroll: normalized page scroll [0 = top … 1 = bottom]
// Each blob has its own parallax speed — foreground blobs move faster
// giving a true multi-layer depth separation as you scroll.
const FRAG = `
precision highp float;

uniform float u_time;
uniform vec2  u_resolution;
uniform float u_scroll;   // 0.0 = top of page, 1.0 = fully scrolled

// ── value noise ────────────────────────────────────────────────────────────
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
    f.y);
}

// ── gaussian blob ──────────────────────────────────────────────────────────
float blob(vec2 uv, vec2 center, float sharpness) {
  vec2 d = uv - center;
  return exp(-dot(d, d) * sharpness);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float t  = u_time * 0.07;
  float s  = u_scroll;          // shorthand

  // ── shared noise for organic displacement ─────────────────────────────
  float n1    = noise2(uv * 2.8 + t * 0.40);
  float n2    = noise2(uv * 1.9 + t * 0.25 + vec2(5.3, 2.1));
  float nDisp = noise2(vec2(t * 0.12, t * 0.09)) * 0.08;

  // ── LAYER 1 – violet nucleus (foreground, fastest parallax) ──────────
  // Moves up quickly + drifts left as camera "pans" into the scene
  vec2 vPos = vec2(
    0.50 + sin(t * 0.53) * 0.18 - s * 0.08,          // slight left drift
    0.08 + cos(t * 0.41) * 0.06 - s * 0.42            // fast upward travel
  );
  float vBlob = blob(uv, vPos + nDisp, 5.5);

  // ── LAYER 2 – violet wing (mid-depth) ────────────────────────────────
  vec2 v2Pos = vec2(
    0.15 + cos(t * 0.37) * 0.10 + s * 0.06,
    0.38 + sin(t * 0.44) * 0.12 - s * 0.25
  );
  float vBlob2 = blob(uv, v2Pos, 6.8);

  // ── LAYER 3 – amber (deep background, moves slowest / opposite) ──────
  // Rises gently to stay in frame as you scroll
  vec2 aPos = vec2(
    0.82 + sin(t * 0.29) * 0.08 - s * 0.04,
    0.80 + cos(t * 0.51) * 0.07 - s * 0.10
  );
  float aBlob = blob(uv, aPos + nDisp * 0.6, 7.0);

  // ── LAYER 4 – rose pocket (near-mid, moves noticeably) ───────────────
  vec2 rPos = vec2(
    0.72 + cos(t * 0.46) * 0.10 + s * 0.12,
    0.44 + sin(t * 0.38) * 0.10 - s * 0.32
  );
  float rBlob = blob(uv, rPos, 9.5);

  // ── LAYER 5 – teal (farthest back, almost static) ────────────────────
  vec2 tPos = vec2(
    0.12 + sin(t * 0.55) * 0.07 + s * 0.03,
    0.80 + cos(t * 0.33) * 0.06 - s * 0.06
  );
  float tBlob = blob(uv, tPos, 10.0);

  // ── Aurora band: sways, also shifts down with depth parallax ─────────
  float bandY   = 0.30 + sin(t * 0.3 + uv.x * 3.14) * 0.07 + s * 0.18;
  float aurora  = smoothstep(0.55, 0.0, abs(uv.y - bandY));
  aurora *= n2 * 0.5 + 0.3;

  // ── A sixth blob: deep indigo that sweeps in from the top as you scroll
  vec2 iPos = vec2(
    0.38 + sin(t * 0.28) * 0.12,
    -0.10 + s * 0.55              // starts off-screen top, scrolls into view
  );
  float iBlob = blob(uv, iPos, 7.5);

  // ── Combine ──────────────────────────────────────────────────────────
  vec3 col = vec3(0.010, 0.006, 0.028);

  col += vec3(0.40, 0.06, 0.95) * vBlob  * 0.70;
  col += vec3(0.22, 0.04, 0.72) * vBlob2 * 0.55;
  col += vec3(0.68, 0.26, 0.02) * aBlob  * 0.60;
  col += vec3(0.62, 0.06, 0.60) * rBlob  * 0.40;
  col += vec3(0.04, 0.42, 0.55) * tBlob  * 0.35;
  col += vec3(0.35, 0.06, 0.82) * aurora * 0.28;
  col += vec3(0.18, 0.05, 0.65) * iBlob  * 0.50;  // indigo newcomer

  // ── Grain ────────────────────────────────────────────────────────────
  col += (n1 - 0.5) * 0.035;

  // ── Vignette ─────────────────────────────────────────────────────────
  vec2 vc = uv - 0.5;
  col *= clamp(1.0 - dot(vc, vc) * 2.5, 0.0, 1.0);

  // ── Dark ceiling ─────────────────────────────────────────────────────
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

    const gl = (
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl")
    ) as WebGLRenderingContext | null;
    if (!gl) return;

    // ── Compile & link ──────────────────────────────────────────────────
    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vert);
    gl.attachShader(prog, frag);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    // ── Full-screen quad ────────────────────────────────────────────────
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(prog, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    // ── Uniforms ────────────────────────────────────────────────────────
    const uTime   = gl.getUniformLocation(prog, "u_time");
    const uRes    = gl.getUniformLocation(prog, "u_resolution");
    const uScroll = gl.getUniformLocation(prog, "u_scroll");

    // ── Resize (half-res for perf, CSS stretches) ───────────────────────
    let w = 0, h = 0;
    const resize = () => {
      w = Math.floor(window.innerWidth  * 0.5);
      h = Math.floor(window.innerHeight * 0.5);
      canvas.width  = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    };
    resize();
    window.addEventListener("resize", resize);

    // ── Scroll tracking (lerped for butter smoothness) ──────────────────
    let rawScroll    = 0;
    let smoothScroll = 0;
    const LERP_SPEED = 0.06;

    const onScroll = () => {
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      rawScroll = maxY > 0 ? window.scrollY / maxY : 0;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // ── Theme detection — pause & clear when in light mode ──────────────
    const isDarkMode = () => document.documentElement.classList.contains("dark");
    let paused = !isDarkMode();

    const clearCanvas = () => {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
    };
    if (paused) clearCanvas();

    const themeObserver = new MutationObserver(() => {
      const nowDark = isDarkMode();
      if (paused && nowDark) {
        // Switching to dark — resume
        paused = false;
        raf = requestAnimationFrame(render);
      } else if (!paused && !nowDark) {
        // Switching to light — pause and wipe canvas
        paused = true;
        cancelAnimationFrame(raf);
        clearCanvas();
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // ── Render loop ─────────────────────────────────────────────────────
    let raf  = 0;
    let lost = false;
    const start = performance.now();

    const render = () => {
      if (lost || paused) return;

      smoothScroll += (rawScroll - smoothScroll) * LERP_SPEED;

      gl.useProgram(prog);
      gl.uniform1f(uTime,   (performance.now() - start) / 1000);
      gl.uniform2f(uRes,    w, h);
      gl.uniform1f(uScroll, smoothScroll);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(render);
    };

    if (!paused) raf = requestAnimationFrame(render);

    // ── Context loss recovery ───────────────────────────────────────────
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
      cancelAnimationFrame(raf);
    };
    const onRestored = () => {
      lost = false;
      if (!paused) raf = requestAnimationFrame(render);
    };
    canvas.addEventListener("webglcontextlost",     onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);

    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener("resize",  resize);
      window.removeEventListener("scroll",  onScroll);
      canvas.removeEventListener("webglcontextlost",     onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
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
