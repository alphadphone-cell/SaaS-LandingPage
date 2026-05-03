import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

// u_dark: 1.0 = dark mode aurora, 0.0 = light mode pastel — lerped in JS for
// smooth animated transition when the theme toggle is clicked.
const FRAG = `
precision highp float;

uniform float u_time;
uniform vec2  u_resolution;
uniform float u_scroll;
uniform float u_dark;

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

// ── floating dust mote layer ───────────────────────────────────────────────
// gridSize  : cells per unit (higher = more particles, smaller)
// driftSpeed: how fast particles drift upward over time
// scrollDrift: extra upward push per scroll unit (parallax depth cue)
// Returns a soft glow value [0..1] for this layer.
float dustLayer(vec2 uv, float gridSize, float driftSpeed, float scrollDrift,
                float t, float s) {
  // Tile UV space into a grid
  vec2 gUV  = uv * gridSize;
  vec2 cell = floor(gUV);
  vec2 fCell = fract(gUV);

  float result = 0.0;

  // Sample the 3×3 neighbourhood so blobs near cell edges aren't clipped
  for (int dy = -1; dy <= 1; dy++) {
    for (int dx = -1; dx <= 1; dx++) {
      vec2 nc = cell + vec2(float(dx), float(dy));

      // Per-particle random values derived from cell id
      float rx     = hash(nc + vec2(1.3, 7.2));
      float ry     = hash(nc + vec2(9.1, 2.7));
      float rPhase = hash(nc + vec2(4.6, 1.8));
      float rSize  = hash(nc + vec2(2.3, 5.9));

      // x stays fixed in cell; y drifts upward, wrapping with fract
      float px = rx;
      float py = fract(ry - t * driftSpeed - s * scrollDrift);

      // Distance from fragment to particle centre (in cell space)
      vec2  diff = fCell - vec2(float(dx) + px, float(dy) + py);
      float dist = length(diff);

      // Soft circular footprint — size varies per particle
      float radius = 0.04 + rSize * 0.06;
      float spot   = smoothstep(radius, 0.0, dist);

      // Per-particle twinkle (slow sinusoidal pulse)
      float twinkle = 0.55 + 0.45 * sin(t * 1.8 * (0.5 + rPhase) + rPhase * 6.283);

      result += spot * twinkle;
    }
  }
  return clamp(result, 0.0, 1.0);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float t  = u_time * 0.07;
  float s  = u_scroll;

  // ── shared noise ──────────────────────────────────────────────────────
  float n1    = noise2(uv * 2.8 + t * 0.40);
  float n2    = noise2(uv * 1.9 + t * 0.25 + vec2(5.3, 2.1));
  float nDisp = noise2(vec2(t * 0.12, t * 0.09)) * 0.08;

  // ── blob positions (shared, both modes animate together) ──────────────

  // LAYER 1 – violet nucleus (foreground, fastest parallax)
  vec2 vPos = vec2(
    0.50 + sin(t * 0.53) * 0.18 - s * 0.08,
    0.08 + cos(t * 0.41) * 0.06 - s * 0.42
  );
  float vBlob = blob(uv, vPos + nDisp, 5.5);

  // LAYER 2 – violet wing (mid-depth)
  vec2 v2Pos = vec2(
    0.15 + cos(t * 0.37) * 0.10 + s * 0.06,
    0.38 + sin(t * 0.44) * 0.12 - s * 0.25
  );
  float vBlob2 = blob(uv, v2Pos, 6.8);

  // LAYER 3 – amber/peach (deep background)
  vec2 aPos = vec2(
    0.82 + sin(t * 0.29) * 0.08 - s * 0.04,
    0.80 + cos(t * 0.51) * 0.07 - s * 0.10
  );
  float aBlob = blob(uv, aPos + nDisp * 0.6, 7.0);

  // LAYER 4 – rose (near-mid)
  vec2 rPos = vec2(
    0.72 + cos(t * 0.46) * 0.10 + s * 0.12,
    0.44 + sin(t * 0.38) * 0.10 - s * 0.32
  );
  float rBlob = blob(uv, rPos, 9.5);

  // LAYER 5 – teal/mint (farthest back)
  vec2 tPos = vec2(
    0.12 + sin(t * 0.55) * 0.07 + s * 0.03,
    0.80 + cos(t * 0.33) * 0.06 - s * 0.06
  );
  float tBlob = blob(uv, tPos, 10.0);

  // Aurora band
  float bandY  = 0.30 + sin(t * 0.3 + uv.x * 3.14) * 0.07 + s * 0.18;
  float aurora = smoothstep(0.55, 0.0, abs(uv.y - bandY));
  aurora *= n2 * 0.5 + 0.3;

  // LAYER 6 – indigo/periwinkle (sweeps in from top as you scroll)
  vec2 iPos = vec2(
    0.38 + sin(t * 0.28) * 0.12,
    -0.10 + s * 0.55
  );
  float iBlob = blob(uv, iPos, 7.5);

  // Vignette factor (shared geometry, used differently per mode)
  vec2  vc  = uv - 0.5;
  float vig = clamp(1.0 - dot(vc, vc) * 2.5, 0.0, 1.0);

  // ── DARK MODE — deep violet base, additive glow ───────────────────────
  vec3 darkCol = vec3(0.010, 0.006, 0.028);
  darkCol += vec3(0.40, 0.06, 0.95) * vBlob  * 0.70;
  darkCol += vec3(0.22, 0.04, 0.72) * vBlob2 * 0.55;
  darkCol += vec3(0.68, 0.26, 0.02) * aBlob  * 0.60;
  darkCol += vec3(0.62, 0.06, 0.60) * rBlob  * 0.40;
  darkCol += vec3(0.04, 0.42, 0.55) * tBlob  * 0.35;
  darkCol += vec3(0.35, 0.06, 0.82) * aurora * 0.28;
  darkCol += vec3(0.18, 0.05, 0.65) * iBlob  * 0.50;
  darkCol += (n1 - 0.5) * 0.035;
  darkCol  *= vig;
  darkCol   = clamp(darkCol, 0.0, 0.38);

  // ── LIGHT MODE — near-white base, pastel mix-toward blobs ────────────
  // Each blob pull the base toward a soft pastel using mix() so colours
  // never over-saturate — they stay dreamy, not harsh.
  vec3 lightCol = vec3(0.988, 0.981, 1.000);              // lavender-white
  lightCol = mix(lightCol, vec3(0.76, 0.63, 0.98), vBlob  * 0.38); // soft lavender
  lightCol = mix(lightCol, vec3(0.70, 0.58, 0.96), vBlob2 * 0.26); // deeper lavender
  lightCol = mix(lightCol, vec3(0.99, 0.81, 0.58), aBlob  * 0.34); // warm apricot
  lightCol = mix(lightCol, vec3(0.97, 0.70, 0.81), rBlob  * 0.28); // rose petal
  lightCol = mix(lightCol, vec3(0.63, 0.89, 0.87), tBlob  * 0.24); // soft mint
  lightCol = mix(lightCol, vec3(0.74, 0.68, 0.97), aurora * 0.22); // lavender mist
  lightCol = mix(lightCol, vec3(0.58, 0.69, 0.97), iBlob  * 0.28); // periwinkle
  lightCol += (n1 - 0.5) * 0.010;                        // gentle grain
  // Vignette for light: pull edges toward pure white
  lightCol = mix(vec3(0.997, 0.994, 1.000), lightCol, vig * 0.80 + 0.20);

  // ── LIGHT MODE PARTICLES — three-layer parallax dust motes ───────────
  // u_time is passed directly (unscaled) so drift feels natural ~6-8s/cell.
  // All three layers are weighted by (1.0 - u_dark) so they fade to zero
  // as the theme animates toward dark mode.
  float lightW = 1.0 - u_dark;
  if (lightW > 0.001) {
    // Layer A — close: large soft spots, fastest upward drift & scroll push
    float dustA = dustLayer(uv, 7.0, 0.020, 0.22, u_time, s);
    // Layer B — mid: medium spots, moderate drift
    float dustB = dustLayer(uv, 13.0, 0.011, 0.12, u_time, s);
    // Layer C — far: tiny haze, very slow, nearly static with scroll
    float dustC = dustLayer(uv, 22.0, 0.006, 0.05, u_time, s);

    // Tint each layer a different pastel so they feel like coloured bokeh
    vec3 tintA = vec3(0.80, 0.70, 1.00); // lavender
    vec3 tintB = vec3(1.00, 0.86, 0.72); // warm peach
    vec3 tintC = vec3(0.70, 0.88, 1.00); // sky periwinkle

    lightCol = mix(lightCol, tintA, dustA * 0.22 * lightW);
    lightCol = mix(lightCol, tintB, dustB * 0.14 * lightW);
    lightCol = mix(lightCol, tintC, dustC * 0.10 * lightW);
  }

  lightCol = clamp(lightCol, 0.0, 1.0);

  // ── BLEND — animated by u_dark uniform ───────────────────────────────
  vec3 col = mix(lightCol, darkCol, u_dark);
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
    const uDark   = gl.getUniformLocation(prog, "u_dark");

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

    // ── Scroll tracking ─────────────────────────────────────────────────
    let rawScroll    = 0;
    let smoothScroll = 0;
    const LERP_SCROLL = 0.06;

    const onScroll = () => {
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      rawScroll = maxY > 0 ? window.scrollY / maxY : 0;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // ── Theme tracking — lerped for animated palette transition ─────────
    const isDarkMode = () => document.documentElement.classList.contains("dark");
    let targetDark  = isDarkMode() ? 1.0 : 0.0;  // where we're heading
    let currentDark = targetDark;                  // where we are right now
    const LERP_DARK = 0.035;                       // ~1 s to cross full range

    const themeObserver = new MutationObserver(() => {
      targetDark = isDarkMode() ? 1.0 : 0.0;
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
      if (lost) return;

      smoothScroll += (rawScroll    - smoothScroll) * LERP_SCROLL;
      currentDark  += (targetDark   - currentDark)  * LERP_DARK;

      gl.useProgram(prog);
      gl.uniform1f(uTime,   (performance.now() - start) / 1000);
      gl.uniform2f(uRes,    w, h);
      gl.uniform1f(uScroll, smoothScroll);
      gl.uniform1f(uDark,   currentDark);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    // ── Context loss recovery ───────────────────────────────────────────
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
      cancelAnimationFrame(raf);
    };
    const onRestored = () => {
      lost = false;
      raf = requestAnimationFrame(render);
    };
    canvas.addEventListener("webglcontextlost",     onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);

    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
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
