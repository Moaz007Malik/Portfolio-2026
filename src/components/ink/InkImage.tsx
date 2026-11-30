"use client";

import { useEffect, useRef } from "react";
import { usePrefs } from "./prefs";

interface Props {
  src?: string;
  alt: string;
  className?: string;
  /** Render in grayscale. */
  mono?: boolean;
  /** Keep grayscale even while hovered (portrait cutouts). */
  stayMono?: boolean;
  /** Anchor the image to the top edge (useful for website screenshots). */
  alignTop?: boolean;
  /** Cover with face bias — object-position ~50% 35% (vandana portrait). */
  faceFocus?: boolean;
  /** Disable the water-ripple hover warp (use with InkFluid smoke overlay). */
  ripple?: boolean;
}

const vertex = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const fragment = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform vec2 uFromSize;
uniform vec2 uToSize;
uniform vec2 uRes;
uniform float uHasFrom;
uniform float uProgress;
uniform float uTime;
uniform vec2 uMouse;
uniform float uHover;
uniform float uMono;
uniform float uStayMono;
uniform float uAlignTop;
uniform float uFaceFocus;
uniform vec3 uInk;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}

vec2 cover(vec2 uv, vec2 size) {
  float ra = uRes.x / uRes.y;
  float ri = size.x / size.y;
  vec2 scale = ra > ri ? vec2(1.0, ri / ra) : vec2(ra / ri, 1.0);
  // Face focus: object-position 50% 35% — shift cover window upward
  vec2 focus = mix(vec2(0.5), vec2(0.5, 0.35), uFaceFocus);
  vec2 c = (uv - focus) * scale + focus;
  float top = 1.0 - (1.0 - uv.y) * scale.y;
  c.y = mix(c.y, top, uAlignTop);
  return c;
}

vec4 sampleImage(sampler2D tex, vec2 uv, vec2 size) {
  vec4 c = texture2D(tex, clamp(cover(uv, size), 0.0, 1.0));
  float g = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  float amount = uMono * mix(1.0 - uHover * 0.85, 1.0, uStayMono);
  c.rgb = mix(c.rgb, vec3(g), amount);
  return c;
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / uRes.y;

  vec2 d = uv - uMouse;
  d.x *= aspect;
  float dist = length(d);
  float ripple = sin(dist * 38.0 - uTime * 5.0) * exp(-dist * 6.0) * 0.014 * uHover;
  vec2 swirl = vec2(-d.y, d.x) * exp(-dist * 9.0) * 0.06 * uHover;
  uv += normalize(d + 1e-5) * ripple + swirl;

  float n = fbm(vUv * 3.2 + vec2(uTime * 0.03, -uTime * 0.02));
  float v = n * 0.75 + (1.0 - vUv.y) * 0.25;
  float th = mix(-0.25, 1.25, uProgress);
  float showTo = smoothstep(th, th - 0.06, v);
  float band = smoothstep(0.12, 0.0, abs(v - th + 0.03)) * step(0.001, uProgress) * step(uProgress, 0.999);

  vec2 warp = (vec2(fbm(vUv * 6.0 + 3.1), fbm(vUv * 6.0 - 1.7)) - 0.5) * 0.08 * band;
  vec4 from = sampleImage(uFrom, uv + warp, uFromSize) * uHasFrom;
  vec4 to = sampleImage(uTo, uv + warp, uToSize);
  vec4 col = mix(from, to, showTo);

  col.rgb = mix(col.rgb, uInk, band * 0.92);
  col.a = max(col.a, band * 0.95);
  gl_FragColor = vec4(col.rgb * col.a, col.a);
}`;

type Tex = { texture: WebGLTexture; width: number; height: number };

export default function InkImage({
  src,
  alt,
  className = "",
  mono = false,
  stayMono = false,
  alignTop = false,
  faceFocus = false,
  ripple = true,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const apiRef = useRef<{ show: (src: string) => void } | null>(null);
  const srcRef = useRef(src);
  const { theme, motion } = usePrefs();
  const stateRef = useRef({ theme, motion, mono, stayMono, alignTop, faceFocus, ripple });

  useEffect(() => {
    stateRef.current = { theme, motion, mono, stayMono, alignTop, faceFocus, ripple };
  }, [theme, motion, mono, stayMono, alignTop, faceFocus, ripple]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const fail = () => {
      canvas.dataset.failed = "true";
      if (imgRef.current && srcRef.current) imgRef.current.src = srcRef.current;
    };
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) {
      fail();
      return;
    }

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
    gl.bindAttribLocation(program, 0, "aPosition");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      fail();
      return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);

    const loc = (name: string) => gl.getUniformLocation(program, name);
    const u = {
      from: loc("uFrom"),
      to: loc("uTo"),
      fromSize: loc("uFromSize"),
      toSize: loc("uToSize"),
      res: loc("uRes"),
      hasFrom: loc("uHasFrom"),
      progress: loc("uProgress"),
      time: loc("uTime"),
      mouse: loc("uMouse"),
      hover: loc("uHover"),
      mono: loc("uMono"),
      stayMono: loc("uStayMono"),
      alignTop: loc("uAlignTop"),
      faceFocus: loc("uFaceFocus"),
      ink: loc("uInk"),
    };
    gl.uniform1i(u.from, 0);
    gl.uniform1i(u.to, 1);

    const blank = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, blank);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));

    let from: Tex | null = null;
    let to: Tex | null = null;
    let progress = 1;
    let transitionStart = 0;
    const duration = 1500;
    let hover = 0;
    let hoverTarget = 0;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let visible = true;
    let raf = 0;
    let requested = "";
    const cache = new Map<string, Promise<Tex | null>>();

    const load = (url: string) => {
      let promise = cache.get(url);
      if (!promise) {
        promise = new Promise<Tex | null>((resolve) => {
          const image = new Image();
          image.crossOrigin = "anonymous";
          image.decoding = "async";
          image.onload = () => {
            const texture = gl.createTexture()!;
            gl.bindTexture(gl.TEXTURE_2D, texture);
            gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
            gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
            resolve({ texture, width: image.naturalWidth, height: image.naturalHeight });
          };
          image.onerror = () => resolve(null);
          image.src = url;
        });
        cache.set(url, promise);
      }
      return promise;
    };

    const show = async (url: string) => {
      requested = url;
      const tex = await load(url);
      if (!tex || requested !== url || tex === to) return;
      from = to;
      to = tex;
      progress = stateRef.current.motion ? 0 : 1;
      transitionStart = performance.now();
    };
    apiRef.current = { show };
    if (srcRef.current) void show(srcRef.current);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const parent = canvas.parentElement;
      const rect = (parent ?? canvas).getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width === w && canvas.height === h) return;
      canvas.width = w;
      canvas.height = h;
    };
    resize();
    requestAnimationFrame(resize);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement ?? canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / rect.width;
      mouse.ty = 1 - (e.clientY - rect.top) / rect.height;
      hoverTarget = 1;
    };
    const onLeave = () => {
      hoverTarget = 0;
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    const start = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || !to) return;
      const {
        motion: motionOn,
        theme: currentTheme,
        mono: monoOn,
        stayMono: stayMonoOn,
        alignTop: top,
        faceFocus: face,
      } = stateRef.current;

      progress = motionOn ? Math.min(1, (now - transitionStart) / duration) : 1;
      const eased = 1 - Math.pow(1 - progress, 3);
      const rippleOn = stateRef.current.ripple;
      hover += ((motionOn && rippleOn ? hoverTarget : 0) - hover) * 0.06;
      mouse.x += (mouse.tx - mouse.x) * 0.1;
      mouse.y += (mouse.ty - mouse.y) * 0.1;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, from?.texture ?? blank);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, to.texture);
      gl.uniform2f(u.fromSize, from?.width ?? 1, from?.height ?? 1);
      gl.uniform2f(u.toSize, to.width, to.height);
      gl.uniform2f(u.res, canvas.width, canvas.height);
      gl.uniform1f(u.hasFrom, from ? 1 : 0);
      gl.uniform1f(u.progress, eased);
      gl.uniform1f(u.time, (now - start) / 1000);
      gl.uniform2f(u.mouse, mouse.x, mouse.y);
      gl.uniform1f(u.hover, hover);
      gl.uniform1f(u.mono, monoOn ? 1 : 0);
      gl.uniform1f(u.stayMono, stayMonoOn ? 1 : 0);
      gl.uniform1f(u.alignTop, top ? 1 : 0);
      gl.uniform1f(u.faceFocus, face ? 1 : 0);
      if (currentTheme === "dark") gl.uniform3f(u.ink, 0.9, 0.9, 0.88);
      else gl.uniform3f(u.ink, 0.07, 0.07, 0.075);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      apiRef.current = null;
      cache.forEach((p) => p.then((tex) => tex && gl.deleteTexture(tex.texture)));
      gl.deleteTexture(blank);
      gl.deleteProgram(program);
    };
  }, []);

  useEffect(() => {
    srcRef.current = src;
    if (!src) return;
    if (canvasRef.current?.dataset.failed && imgRef.current) imgRef.current.src = src;
    else apiRef.current?.show(src);
  }, [src]);

  return (
    <div className={`relative h-full w-full min-h-0 min-w-0 ${className}`}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        className="peer block h-full w-full cursor-crosshair touch-none data-[failed]:hidden"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        alt=""
        aria-hidden
        className={`absolute inset-0 hidden h-full w-full object-cover peer-data-[failed]:block ${
          alignTop ? "object-top" : faceFocus ? "object-[50%_35%]" : ""
        } ${mono ? "grayscale" : ""}`}
      />
    </div>
  );
}
