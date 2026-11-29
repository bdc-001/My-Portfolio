// Site background in plain WebGL, two passes:
// 1. a full-screen shader for the violet light, faint stars and grain;
// 2. a few thousand additive points that morph between shapes as the page scrolls:
//    horizon wave -> globe -> eclipse ring -> double helix.

const LIGHT_VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const LIGHT_FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_scroll;
uniform vec2 u_pointer;
uniform vec2 u_focus;
uniform float u_intensity;

const vec3 INK = vec3(0.035, 0.035, 0.047);
const vec3 VIOLET = vec3(0.62, 0.50, 0.98);
const vec3 INDIGO = vec3(0.36, 0.38, 0.95);
const vec3 FUCHSIA = vec3(0.78, 0.36, 0.92);

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return v;
}

float stars(vec2 p, float scale, float density, float t) {
  vec2 sp = p * scale;
  vec2 cell = floor(sp);
  float h = hash(cell);
  if (h < density) return 0.0;
  vec2 pos = cell + 0.5 + (vec2(hash(cell + 7.1), hash(cell + 3.7)) - 0.5) * 0.7;
  float twinkle = 0.55 + 0.45 * sin(t * (0.6 + h * 1.4) + h * 40.0);
  return smoothstep(0.16, 0.0, length(sp - pos)) * twinkle;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
  float t = u_time;
  float aspect = u_res.x / u_res.y;

  vec2 f = u_focus * vec2(0.5 * aspect, 0.5);
  vec2 rel = p - f;
  float d = length(rel);
  float warp = fbm(p * 1.3 + vec2(t * 0.035, -t * 0.028 + u_scroll * 0.12));

  vec2 dir = rel / max(d, 0.001);
  float rays = fbm(dir * 2.4 + vec2(d * 1.1 - t * 0.05, warp * 1.4));
  // Shafts converge to a point at the source; hand that area to the smooth noise instead.
  rays = mix(warp, rays, smoothstep(0.08, 0.55, d));
  float light = exp(-d * d * 2.4) * (0.35 + 1.1 * rays * rays) * 0.5;

  vec3 tint = mix(VIOLET, INDIGO, smoothstep(-0.6, 0.6, p.x - f.x + (warp - 0.5) * 1.2));
  tint = mix(tint, FUCHSIA, smoothstep(0.58, 0.85, warp) * 0.45);
  vec3 col = INK + tint * light * u_intensity;

  vec2 g = -f * 0.8 + vec2(0.0, -0.1);
  col += INDIGO * exp(-dot(g - p, g - p) * 3.2) * 0.06 * u_intensity;

  vec2 m = p - u_pointer * vec2(0.5 * aspect, 0.5);
  col += VIOLET * exp(-dot(m, m) * 16.0) * 0.06;

  vec2 drift = vec2(t * 0.004, u_scroll * 0.06);
  float s = stars(p + drift, 38.0, 0.97, t) * 0.6 + stars(p + drift * 2.2, 64.0, 0.98, t * 1.3) * 0.4;
  col += vec3(0.82, 0.8, 1.0) * s;

  col *= mix(1.0, 0.72, smoothstep(0.5, 1.35, length(p * vec2(0.85, 1.0))));
  col += (hash(gl_FragCoord.xy + fract(t * 7.3) * 91.0) - 0.5) * 0.024;
  gl_FragColor = vec4(col, 1.0);
}
`;

const POINT_VERT = `
attribute vec3 a_seed;
uniform float u_time;
uniform float u_morph;
uniform float u_side;
uniform float u_aspect;
uniform float u_dpr;
uniform float u_alpha;
uniform float u_burst;
uniform float u_spin;
uniform vec2 u_pointer;
varying float v_alpha;
varying vec3 v_color;

const float TAU = 6.2831853;
const float CAMERA_Z = 6.0;
const float FOCAL = 3.17;

vec3 rotY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); }
vec3 rotX(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z); }

// The horizon spans the whole viewport; the other shapes sit to one side of the copy.
vec3 wave(vec3 s) {
  float x = (s.x - 0.5) * 12.0;
  float z = -s.y * 7.0 + 1.5;
  float y = sin(x * 0.7 + u_time * 0.5) * 0.22 + cos(z * 1.3 - u_time * 0.4 + x * 0.3) * 0.2;
  return vec3(x, y - 1.55, z);
}

vec3 globe(vec3 s) {
  float th = s.x * TAU;
  float ph = acos(2.0 * s.y - 1.0);
  vec3 p = vec3(sin(ph) * cos(th), cos(ph), sin(ph) * sin(th)) * (1.25 + (s.z - 0.5) * 0.05);
  return p;
}

vec3 ring(vec3 s) {
  float a = s.x * TAU + u_time * 0.06 * (1.0 + s.z);
  float r = 1.05 + pow(s.y, 1.6) * 1.05;
  vec3 p = vec3(cos(a) * r, (s.z - 0.5) * 0.06, sin(a) * r);
  return rotX(p, 1.12);
}

vec3 helix(vec3 s) {
  float h = s.x;
  float y = (h - 0.5) * 4.4;
  float a = h * 15.0;
  vec3 strandA = vec3(cos(a) * 0.75, y, sin(a) * 0.75);
  vec3 strandB = vec3(cos(a + 3.14159) * 0.75, y, sin(a + 3.14159) * 0.75);
  if (s.y < 0.42) return strandA;
  if (s.y < 0.84) return strandB;
  // Rungs: points spread along the bar between the two strands at evenly spaced heights.
  float rung = floor(h * 26.0) / 26.0;
  float ra = rung * 15.0;
  float ry = (rung - 0.5) * 4.4;
  return mix(vec3(cos(ra) * 0.75, ry, sin(ra) * 0.75), vec3(cos(ra + 3.14159) * 0.75, ry, sin(ra + 3.14159) * 0.75), s.z);
}

vec3 shape(float k, vec3 s) {
  if (k < 0.5) return wave(s);
  vec3 p;
  if (k < 1.5) p = globe(s);
  else if (k < 2.5) p = ring(s);
  else p = helix(s);
  p = rotY(p, u_time * 0.12 + u_spin);
  p = rotX(p, u_pointer.y * 0.18);
  p = rotY(p, u_pointer.x * 0.3);
  return p + vec3(u_side, 0.05, 0.0);
}

void main() {
  vec3 s = a_seed;
  float a = floor(u_morph);
  float b = min(a + 1.0, 3.0);
  // Points leave in a staggered wave instead of all at once.
  float local = smoothstep(0.0, 1.0, clamp(fract(u_morph) * 1.6 - s.z * 0.6, 0.0, 1.0));
  vec3 p = mix(shape(a, s), shape(b, s), local);

  p += vec3(sin(u_time * 0.7 + s.x * 40.0), cos(u_time * 0.6 + s.y * 37.0), sin(u_time * 0.5 + s.z * 29.0)) * 0.025;
  p += (s - 0.5) * u_burst * 4.0;

  float w = CAMERA_Z - p.z;
  vec2 ndc = vec2(p.x * FOCAL / u_aspect, p.y * FOCAL) / w;

  // Points near the cursor step aside.
  vec2 diff = (ndc - u_pointer) * vec2(u_aspect, 1.0);
  float dist = length(diff);
  float push = smoothstep(0.32, 0.0, dist) * 0.08;
  ndc += normalize(diff + 0.0001) / vec2(u_aspect, 1.0) * push;

  gl_Position = vec4(ndc * w, 0.0, w);
  float sparkle = step(0.975, s.z);
  gl_PointSize = (2.6 + sparkle * 2.2) * u_dpr * (CAMERA_Z / w);

  float near = clamp(1.45 - w / 11.0, 0.3, 1.0);
  v_alpha = u_alpha * near * (0.6 + 0.6 * s.y) * (1.0 + sparkle);
  v_color = mix(vec3(0.45, 0.42, 0.98), vec3(0.72, 0.6, 1.0), s.x);
  v_color = mix(v_color, vec3(0.95, 0.93, 1.0), sparkle * 0.8);
}
`;

const POINT_FRAG = `
precision mediump float;
varying float v_alpha;
varying vec3 v_color;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.05, d);
  gl_FragColor = vec4(v_color * a * v_alpha, 1.0);
}
`;

const SHAPES = 3;

// Per route mode: where the light sits, how strong it is, and which shape the points hold.
// `morph: null` means the points follow the scroll.
const MODES = {
  drift: { focus: [0.62, 0.78], intensity: 1, alpha: 0.85, morph: null },
  read: { focus: [0.0, 1.05], intensity: 0.5, alpha: 0.3, morph: 0 },
  stack: { focus: [0.95, 0.35], intensity: 0.8, alpha: 0.7, morph: 3 },
  chaos: { focus: [-0.2, 0.6], intensity: 1.1, alpha: 0.9, morph: 1 },
};

const damp = (current, target, lambda, dt) => current + (target - current) * (1 - Math.exp(-lambda * dt));

const seeded = (seed) => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

function program(gl, vertSource, fragSource) {
  const compile = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) || "shader");
    return shader;
  };
  const prog = gl.createProgram();
  const shaders = [compile(gl.VERTEX_SHADER, vertSource), compile(gl.FRAGMENT_SHADER, fragSource)];
  shaders.forEach((shader) => gl.attachShader(prog, shader));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || "link");
  return { prog, shaders };
}

const uniforms = (gl, prog, names) => Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(prog, name)]));

export function createStageScene(canvas, { still = false } = {}) {
  const small = window.innerWidth < 1024;
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
  if (!gl) throw new Error("webgl unavailable");

  const light = program(gl, LIGHT_VERT, LIGHT_FRAG);
  const points = program(gl, POINT_VERT, POINT_FRAG);
  const lightU = uniforms(gl, light.prog, ["u_res", "u_time", "u_scroll", "u_pointer", "u_focus", "u_intensity"]);
  const pointU = uniforms(gl, points.prog, [
    "u_time", "u_morph", "u_side", "u_aspect", "u_dpr", "u_alpha", "u_burst", "u_spin", "u_pointer",
  ]);
  const aPos = gl.getAttribLocation(light.prog, "a_pos");
  const aSeed = gl.getAttribLocation(points.prog, "a_seed");

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

  const COUNT = small ? 2200 : 5200;
  const random = seeded(7);
  const seeds = new Float32Array(COUNT * 3);
  for (let i = 0; i < seeds.length; i += 1) seeds[i] = random();
  const seedBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, seedBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);

  const state = {
    mode: "drift",
    active: true,
    frame: 0,
    last: performance.now(),
    time: 0,
    dpr: 1,
    pointer: { x: 0.4, y: 0.4 },
    smoothPointer: { x: 0.4, y: 0.4 },
    focus: [...MODES.drift.focus],
    intensity: 0,
    alpha: 0,
    morph: 0,
    burst: 0,
    spin: 0,
    spinVelocity: 0,
    lastScroll: window.scrollY,
  };

  function resize() {
    state.dpr = Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5);
    canvas.width = Math.max(1, Math.round((canvas.clientWidth || window.innerWidth) * state.dpr));
    canvas.height = Math.max(1, Math.round((canvas.clientHeight || window.innerHeight) * state.dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
    if (still) draw(1 / 60, true);
  }

  function scrollMorph() {
    const vh = Math.max(window.innerHeight, 1);
    const range = Math.max(document.documentElement.scrollHeight - vh * 1.6, 1);
    return SHAPES * Math.min(Math.max((window.scrollY - vh * 0.45) / range, 0), 1);
  }

  function draw(dt, snap = false) {
    const target = MODES[state.mode] ?? MODES.drift;
    const vh = Math.max(window.innerHeight, 1);
    const scroll = window.scrollY / vh;
    const k = snap ? Infinity : 1;
    const wander = state.mode === "drift" ? 1 : 0.3;

    state.focus[0] = damp(state.focus[0], target.focus[0] + Math.sin(scroll * 0.55) * 0.35 * wander, 1.6 * k, dt);
    state.focus[1] = damp(state.focus[1], target.focus[1] - (1 - Math.cos(scroll * 0.4)) * 0.22 * wander, 1.6 * k, dt);
    state.burst *= Math.exp(-2.2 * dt);
    state.intensity = damp(state.intensity, target.intensity + state.burst * 0.6, 1.4 * k, dt);
    state.alpha = damp(state.alpha, target.alpha, 1.2 * k, dt);
    state.morph = damp(state.morph, target.morph ?? scrollMorph(), 2.4 * k, dt);
    state.smoothPointer.x = damp(state.smoothPointer.x, state.pointer.x, 2.2 * k, dt);
    state.smoothPointer.y = damp(state.smoothPointer.y, state.pointer.y, 2.2 * k, dt);

    const velocity = (window.scrollY - state.lastScroll) / Math.max(dt, 1 / 120) / vh;
    state.lastScroll = window.scrollY;
    state.spinVelocity = damp(state.spinVelocity, Math.max(-1.5, Math.min(1.5, velocity * 0.6)), 3, dt);
    state.spin += state.spinVelocity * dt;
    if (!still) state.time += dt;

    const aspect = canvas.width / canvas.height;
    const side = small ? 0 : Math.min(1.75, 0.62 * 1.89 * aspect);

    gl.disable(gl.BLEND);
    gl.useProgram(light.prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(lightU.u_res, canvas.width, canvas.height);
    gl.uniform1f(lightU.u_time, state.time + 20);
    gl.uniform1f(lightU.u_scroll, scroll);
    gl.uniform2f(lightU.u_pointer, state.smoothPointer.x, state.smoothPointer.y);
    gl.uniform2f(lightU.u_focus, state.focus[0], state.focus[1]);
    gl.uniform1f(lightU.u_intensity, state.intensity);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.disableVertexAttribArray(aPos);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.useProgram(points.prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, seedBuffer);
    gl.enableVertexAttribArray(aSeed);
    gl.vertexAttribPointer(aSeed, 3, gl.FLOAT, false, 0, 0);
    gl.uniform1f(pointU.u_time, state.time);
    gl.uniform1f(pointU.u_morph, state.morph);
    gl.uniform1f(pointU.u_side, side);
    gl.uniform1f(pointU.u_aspect, aspect);
    gl.uniform1f(pointU.u_dpr, state.dpr);
    gl.uniform1f(pointU.u_alpha, state.alpha * (small ? 0.65 : 1));
    gl.uniform1f(pointU.u_burst, state.burst);
    gl.uniform1f(pointU.u_spin, state.spin);
    gl.uniform2f(pointU.u_pointer, state.smoothPointer.x, state.smoothPointer.y);
    gl.drawArrays(gl.POINTS, 0, COUNT);
    gl.disableVertexAttribArray(aSeed);
  }

  function loop(now) {
    if (!state.active) return;
    const dt = Math.min((now - state.last) / 1000, 0.05);
    state.last = now;
    draw(dt);
    state.frame = requestAnimationFrame(loop);
  }

  function setActive(active) {
    if (still || active === state.active) return;
    state.active = active;
    if (active) {
      state.last = performance.now();
      state.frame = requestAnimationFrame(loop);
    } else {
      cancelAnimationFrame(state.frame);
    }
  }

  const onPointer = (event) => {
    if (event.pointerType !== "mouse") return;
    state.pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    state.pointer.y = 1 - (event.clientY / window.innerHeight) * 2;
  };
  const onScroll = () => {
    if (still) draw(1 / 60, true);
  };
  const onVisibility = () => setActive(!document.hidden);
  const onLost = (event) => {
    event.preventDefault();
    setActive(false);
  };

  window.addEventListener("pointermove", onPointer, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  canvas.addEventListener("webglcontextlost", onLost);
  resize();
  if (!still) state.frame = requestAnimationFrame(loop);

  return {
    resize,
    setMode(mode) {
      state.mode = mode;
      if (still) draw(1 / 60, true);
    },
    setProgress() {},
    burst() {
      if (!still) state.burst = Math.max(state.burst, 0.7);
    },
    dispose() {
      state.active = false;
      cancelAnimationFrame(state.frame);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onLost);
      gl.deleteBuffer(quad);
      gl.deleteBuffer(seedBuffer);
      [light, points].forEach(({ prog, shaders }) => {
        shaders.forEach((shader) => gl.deleteShader(shader));
        gl.deleteProgram(prog);
      });
    },
  };
}
