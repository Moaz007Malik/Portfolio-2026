/**
 * Curl-noise ink tray (vandana.design style). Ambient curl drifts a density
 * field; the cursor stirs a tiny amount of dye. Transparent canvas composites
 * over the page background.
 */

export interface FluidOptions {
  /** Sim resolution as a fraction of canvas size (0.4–0.7). */
  sim?: number;
  /** Per-frame density retention. Closer to 1 = longer trails. */
  decay?: number;
  /** Ambient curl strength. */
  flow?: number;
  /** Mouse / drop radius scale. */
  radius?: number;
  /** How hard the cursor pushes the field. */
  push?: number;
  /** Legacy aliases kept so older call sites still type-check. */
  simResolution?: number;
  dyeResolution?: number;
  densityDissipation?: number;
  velocityDissipation?: number;
  pressure?: number;
  pressureIterations?: number;
  curl?: number;
  splatRadius?: number;
}

type Program = {
  program: WebGLProgram;
  uniforms: Record<string, WebGLUniformLocation | null>;
};

type Target = {
  tex: WebGLTexture;
  fb: WebGLFramebuffer;
  w: number;
  h: number;
};

type Drop = {
  x: number;
  y: number;
  amt: number;
  vx: number;
  vy: number;
  life: number;
  radius: number;
};

const VS = `#version 300 es
precision highp float;
in vec2 aPos;
void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`;

const NOISE = `
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 x){
  vec2 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float field(vec2 p, float t){
  return noise(p * 1.7 + vec2(0.0, t * 0.06)) + 0.5 * noise(p * 3.4 - vec2(t * 0.05, 0.0));
}
vec2 curl(vec2 p, float t){
  float e = 0.02;
  float a = field(p + vec2(0.0, e), t);
  float b = field(p - vec2(0.0, e), t);
  float c = field(p + vec2(e, 0.0), t);
  float d = field(p - vec2(e, 0.0), t);
  return vec2(a - b, -(c - d)) / (2.0 * e);
}
`;

const ADVECT = `#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uPrev;
uniform vec2 uRes;
uniform float uTime;
uniform float uAspect;
uniform float uDecay;
uniform float uFlow;
uniform vec4 uMouse;      // xy uv, z amount, w radius
uniform vec2 uMouseVel;
uniform vec4 uDrops[4];   // xy uv, z amount, w radius
uniform vec2 uDropVel[4];
out vec4 fragColor;
${NOISE}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = vec2(uv.x * uAspect, uv.y);
  vec2 vel = (curl(p * 1.6, uTime) * 0.0017 + curl(p * 4.2 + 7.0, uTime) * 0.0005) * uFlow;
  float add = 0.0;

  vec2 d = (uv - uMouse.xy) * vec2(uAspect, 1.0);
  float f = exp(-dot(d, d) / max(uMouse.w * uMouse.w, 1e-6));
  vel += uMouseVel * f;
  add += uMouse.z * f;

  for (int i = 0; i < 4; i++) {
    vec4 dr = uDrops[i];
    if (dr.z <= 0.0) continue;
    vec2 dd = (uv - dr.xy) * vec2(uAspect, 1.0);
    float ff = exp(-dot(dd, dd) / max(dr.w * dr.w, 1e-6));
    vel += uDropVel[i] * ff;
    add += dr.z * ff;
  }

  vec2 src = uv - vel;
  vec2 px = 1.0 / uRes;
  float c0 = texture(uPrev, src).r;
  float blur = (
    texture(uPrev, src + vec2(px.x, 0.0)).r +
    texture(uPrev, src - vec2(px.x, 0.0)).r +
    texture(uPrev, src + vec2(0.0, px.y)).r +
    texture(uPrev, src - vec2(0.0, px.y)).r
  ) * 0.25;
  float ink = mix(c0, blur, 0.012 * uFlow);
  ink = ink * uDecay + add;
  fragColor = vec4(clamp(ink, 0.0, 2.0), 0.0, 0.0, 1.0);
}`;

const DISPLAY = `#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uInk;
uniform vec2 uRes;
uniform vec3 inkColor;
uniform vec3 sheenColor;
uniform float strength;
uniform float uDark;
uniform float uWhite;
uniform float uTime;
uniform float uFlow;
out vec4 fragColor;
${NOISE}
float den(vec2 t){ return texture(uInk, t).r; }
float h1(vec2 p){
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float glit(vec2 q, float seed, float dens, vec3 n){
  vec2 gp = q * uRes / 2.4;
  vec2 c = floor(gp) + seed;
  vec2 f = fract(gp) - 0.5;
  float r1 = h1(c), r2 = h1(c + 17.31), r3 = h1(c + 43.7);
  if (r1 > dens) return 0.0;
  vec2 o = (vec2(r2, r3) - 0.5) * 0.4;
  float dm = 1.0 - smoothstep(0.1, 0.42, length(f - o));
  float tw = pow(0.5 + 0.5 * sin(uTime * (1.1 + r3 * 4.0) + r1 * 90.0), 12.0);
  vec3 fN = normalize(n + vec3((r2 - 0.5) * 2.2, (r3 - 0.5) * 2.2, 0.0));
  float hit = pow(max(dot(fN, vec3(-0.247, 0.329, 0.911)), 0.0), 140.0);
  return dm * (0.3 + 0.55 * r2 + tw * 1.5 + hit * 2.6);
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float d = den(uv);
  vec2 e = 1.5 / uRes;
  float gx = den(uv + vec2(e.x, 0.0)) - den(uv - vec2(e.x, 0.0));
  float gy = den(uv + vec2(0.0, e.y)) - den(uv - vec2(0.0, e.y));
  float edge = clamp(length(vec2(gx, gy)) * 6.0, 0.0, 1.0);
  float cover = 1.0 - exp(-d * 2.3);
  float alpha = cover * strength;

  if (uWhite > 0.5) {
    // Same color as page --background (passed as inkColor). Near-opaque so it
    // reads as paper, not black ink and not bright white haze over the face.
    vec3 ink = inkColor;
    float a = clamp(cover * strength, 0.0, 0.9);
    fragColor = vec4(ink, a);
    return;
  }

  if (uDark > 0.5) {
    // Champagne glitter suspended in thin water
    float asp = uRes.x / uRes.y;
    vec2 p = vec2(uv.x * asp, uv.y);
    vec2 vel = (curl(p * 1.6, uTime) * 0.0017 + curl(p * 4.2 + 7.0, uTime) * 0.0005) * uFlow * 36.0;
    vec3 n = normalize(vec3(-gx * 3.0, -gy * 3.0, 0.4));
    float T = 0.7;
    float ph = uTime / T;
    float pa = fract(ph), pb = fract(ph + 0.5);
    float wa = 1.0 - abs(2.0 * pa - 1.0), wb = 1.0 - wa;
    float sa = mod(floor(ph), 61.0) * 7.13;
    float sb = mod(floor(ph + 0.5), 61.0) * 7.13 + 311.7;
    vec2 qa = uv - vel * pa * T, qb = uv - vel * pb * T;
    float dens = cover * 0.78;
    float g = glit(qa, sa, dens, n) * wa + glit(qb, sb, dens, n) * wb;
    vec3 tint = sheenColor;
    vec3 col = tint * cover * 0.075 + tint * g * 0.55;
    float a = clamp(cover * 0.55 + g * 0.35, 0.0, 1.0) * strength;
    fragColor = vec4(col, a);
    return;
  }

  // Light mode: soft blue-grey wash → charcoal (vandana thin/thick)
  vec3 thin = vec3(0.36, 0.40, 0.50);
  vec3 thick = vec3(0.05, 0.05, 0.07);
  vec3 ink = mix(thin, thick, smoothstep(0.15, 0.9, d));
  ink -= edge * 0.08 * (1.0 - cover * 0.6);
  fragColor = vec4(ink, min(alpha, 0.72));
}`;

export class FluidSim {
  readonly gl: WebGL2RenderingContext;
  private canvas: HTMLCanvasElement;
  private opts: {
    sim: number;
    decay: number;
    flow: number;
    radius: number;
    push: number;
  };
  private advect!: Program;
  private display!: Program;
  private quad!: WebGLBuffer;
  private A!: Target;
  private B!: Target;
  private ping = true;
  private simW = 0;
  private simH = 0;
  private time = 0;
  private mouse = { x: 0.5, y: 0.5, amount: 0, radius: 0.016, vx: 0, vy: 0, active: false };
  private drops: Drop[] = [];
  private halfFloat = true;

  inkColor = [0.05, 0.05, 0.07];
  sheenColor = [0.96, 0.85, 0.64];
  strength = 0.85;
  dark = false;
  white = false;

  static create(canvas: HTMLCanvasElement, opts: FluidOptions = {}): FluidSim | null {
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
    });
    if (!gl) return null;
    try {
      return new FluidSim(canvas, gl, opts);
    } catch {
      return null;
    }
  }

  private constructor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, opts: FluidOptions) {
    this.canvas = canvas;
    this.gl = gl;
    // Map legacy NS options into curl-noise knobs when provided
    const legacyDecay =
      opts.densityDissipation != null ? Math.max(0.96, 1 - opts.densityDissipation * 0.02) : undefined;
    this.opts = {
      sim: opts.sim ?? 0.62,
      decay: opts.decay ?? legacyDecay ?? 0.9978,
      flow: opts.flow ?? (opts.curl != null ? Math.min(1.4, opts.curl / 22) : 1.1),
      radius: opts.radius ?? (opts.splatRadius != null ? opts.splatRadius * 8 : 1),
      push: opts.push ?? 0.8,
    };

    gl.getExtension("EXT_color_buffer_float");
    gl.getExtension("EXT_color_buffer_half_float");
    this.halfFloat = !!(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"));
    if (!this.halfFloat) this.opts.decay = Math.min(this.opts.decay, 0.975);

    this.advect = this.compile(ADVECT);
    this.display = this.compile(DISPLAY);
    this.quad = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  }

  private compile(fsSrc: string): Program {
    const gl = this.gl;
    const vs = gl.createShader(gl.VERTEX_SHADER)!;
    gl.shaderSource(vs, VS);
    gl.compileShader(vs);
    if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(vs) || "vs");

    const fs = gl.createShader(gl.FRAGMENT_SHADER)!;
    gl.shaderSource(fs, fsSrc);
    gl.compileShader(fs);
    if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(fs) || "fs");

    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.bindAttribLocation(program, 0, "aPos");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || "link");

    const uniforms: Record<string, WebGLUniformLocation | null> = {};
    const n = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const info = gl.getActiveUniform(program, i);
      if (!info) continue;
      uniforms[info.name.replace(/\[0]$/, "")] = gl.getUniformLocation(program, info.name);
    }
    return { program, uniforms };
  }

  private makeTarget(w: number, h: number): Target {
    const gl = this.gl;
    const tex = gl.createTexture()!;
    const fb = gl.createFramebuffer()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (this.halfFloat) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    } else {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { tex, fb, w, h };
  }

  private disposeTarget(t?: Target) {
    if (!t) return;
    this.gl.deleteTexture(t.tex);
    this.gl.deleteFramebuffer(t.fb);
  }

  resize(width: number, height: number) {
    const w = Math.max(2, Math.floor(width));
    const h = Math.max(2, Math.floor(height));
    if (this.canvas.width === w && this.canvas.height === h && this.A) return false;
    this.canvas.width = w;
    this.canvas.height = h;
    const simW = Math.max(32, Math.floor(w * this.opts.sim));
    const simH = Math.max(32, Math.floor(h * this.opts.sim));
    this.disposeTarget(this.A);
    this.disposeTarget(this.B);
    this.A = this.makeTarget(simW, simH);
    this.B = this.makeTarget(simW, simH);
    this.simW = simW;
    this.simH = simH;
    this.ping = true;
    return true;
  }

  /** Continuous cursor stir — call every frame while the pointer is over the tray. */
  setMouse(x: number, y: number, vx: number, vy: number, amount: number, radius: number) {
    this.mouse = {
      x,
      y,
      vx: Math.max(-0.03, Math.min(0.03, vx)) * this.opts.push,
      vy: Math.max(-0.03, Math.min(0.03, vy)) * this.opts.push,
      amount,
      radius: radius * this.opts.radius,
      active: true,
    };
  }

  clearMouse() {
    this.mouse.active = false;
    this.mouse.amount = 0;
    this.mouse.vx = 0;
    this.mouse.vy = 0;
  }

  /** Seed / click / ambient drop. Coordinates are 0–1 UV. */
  addDrop(x: number, y: number, amount = 0.55, vx = 0, vy = 0, _radius = 0.045) {
    this.drops.push({
      x,
      y,
      amt: amount,
      vx,
      vy,
      life: 1,
      // Radius grows as the drop ages (vandana: 0.018 → 0.04)
      radius: 0.018 * this.opts.radius,
    });
    if (this.drops.length > 4) this.drops.shift();
  }

  /** Run the sim silently so opening seeds stretch into filaments before first paint. */
  settle(frames = 20) {
    for (let i = 0; i < frames; i++) this.step();
  }

  /**
   * Compatibility with the old NS splat API used by InkFluid.
   * Velocity is normalized into the curl-noise mouse space.
   */
  splat(x: number, y: number, dx: number, dy: number, amount: number, radiusScale = 1) {
    const speed = Math.hypot(dx, dy);
    if (speed < 1e-6 && amount > 0.08) {
      this.addDrop(x, y, amount, (Math.random() - 0.5) * 0.004, (Math.random() - 0.5) * 0.004, 0.04 * radiusScale);
      return;
    }
    this.setMouse(x, y, dx * 0.15, dy * 0.15, amount, 0.016 * radiusScale);
  }

  step(_dt = 1 / 60) {
    if (!this.A) return;
    const gl = this.gl;
    this.time += 1 / 60;

    for (const d of this.drops) {
      d.life -= 0.02;
      d.x += d.vx * 0.4;
      d.y += d.vy * 0.4;
    }
    this.drops = this.drops.filter((d) => d.life > 0);

    const read = this.ping ? this.A : this.B;
    const write = this.ping ? this.B : this.A;
    const u = this.advect.uniforms;
    gl.useProgram(this.advect.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    gl.uniform2f(u.uRes, this.simW, this.simH);
    gl.uniform1f(u.uTime, this.time);
    gl.uniform1f(u.uAspect, this.simW / this.simH);
    gl.uniform1f(u.uDecay, this.opts.decay);
    gl.uniform1f(u.uFlow, this.opts.flow);

    const m = this.mouse;
    gl.uniform4f(
      u.uMouse,
      m.active ? m.x : -1,
      m.active ? m.y : -1,
      m.active ? m.amount : 0,
      m.radius || 0.016
    );
    gl.uniform2f(u.uMouseVel, m.vx, m.vy);

    const DV = new Float32Array(16);
    const DVEL = new Float32Array(8);
    for (let i = 0; i < 4; i++) {
      const d = this.drops[i];
      if (d) {
        // Vandana injects amt * life * 0.16 — without the 0.16 factor drops become smoke bombs
        const radius = (0.018 + (1 - d.life) * 0.022) * this.opts.radius;
        DV.set([d.x, d.y, Math.max(0, d.life) * d.amt * 0.16, radius], i * 4);
        DVEL.set([d.vx, d.vy], i * 2);
      }
    }
    gl.uniform4fv(u.uDrops, DV);
    gl.uniform2fv(u.uDropVel, DVEL);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, read.tex);
    gl.uniform1i(u.uPrev, 0);

    gl.bindFramebuffer(gl.FRAMEBUFFER, write.fb);
    gl.viewport(0, 0, this.simW, this.simH);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    this.ping = !this.ping;

    // One-frame mouse stir — next frame needs a fresh setMouse from the pointer
    if (m.active) {
      m.amount *= 0.15;
      m.vx *= 0.5;
      m.vy *= 0.5;
    }
  }

  render() {
    if (!this.A) return;
    const gl = this.gl;
    const read = this.ping ? this.A : this.B;
    const u = this.display.uniforms;
    gl.useProgram(this.display.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, read.tex);
    gl.uniform1i(u.uInk, 0);
    gl.uniform2f(u.uRes, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.uniform3f(u.inkColor, this.inkColor[0], this.inkColor[1], this.inkColor[2]);
    gl.uniform3f(u.sheenColor, this.sheenColor[0], this.sheenColor[1], this.sheenColor[2]);
    gl.uniform1f(u.strength, this.strength);
    gl.uniform1f(u.uDark, this.dark ? 1 : 0);
    gl.uniform1f(u.uWhite, this.white ? 1 : 0);
    gl.uniform1f(u.uTime, this.time);
    gl.uniform1f(u.uFlow, this.opts.flow);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  destroy() {
    this.disposeTarget(this.A);
    this.disposeTarget(this.B);
    this.gl.deleteBuffer(this.quad);
    this.gl.deleteProgram(this.advect.program);
    this.gl.deleteProgram(this.display.program);
  }
}
