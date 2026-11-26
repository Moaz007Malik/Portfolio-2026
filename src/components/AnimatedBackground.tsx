"use client";

import { useEffect, useRef, useCallback, useState } from "react";

const vertexShader = `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragmentShader = `
  precision lowp float;
  uniform float time;
  uniform vec2 resolution;
  uniform vec2 mouse;
  uniform float scroll;
  
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }
  
  float fbm(vec2 p) {
    float v = 0.0;
    v += noise(p * 1.0) * 0.5;
    v += noise(p * 2.0) * 0.25;
    v += noise(p * 4.0) * 0.125;
    return v;
  }
  
  void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    vec2 p = uv * 2.0 - 1.0;
    p.x *= resolution.x / resolution.y;
    
    float t = time * 0.05;
    vec2 m = (mouse - 0.5) * 0.1;
    float s = scroll * 0.0002;
    
    float n = fbm(p * 0.6 + vec2(t, s) + m);
    
    vec3 col = vec3(0.02);
    col = mix(col, vec3(0.04, 0.045, 0.03), n * 0.4);
    col = mix(col, vec3(0.78, 1.0, 0.0), smoothstep(0.6, 0.8, n) * 0.06);
    
    float vig = 1.0 - length(p) * 0.25;
    col *= vig;
    
    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const scrollRef = useRef(0);
  const glRef = useRef<WebGLRenderingContext | null>(null);
  const programRef = useRef<WebGLProgram | null>(null);
  const startTimeRef = useRef(0);
  const isVisibleRef = useRef(true);
  const [isReady, setIsReady] = useState(false);

  const createShader = useCallback((gl: WebGLRenderingContext, type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }, []);

  const initGL = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return false;

    const gl = canvas.getContext("webgl", { 
      alpha: false, 
      antialias: false,
      powerPreference: "low-power",
      preserveDrawingBuffer: false,
    });
    if (!gl) return false;

    const vs = createShader(gl, gl.VERTEX_SHADER, vertexShader);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, fragmentShader);
    if (!vs || !fs) return false;

    const program = gl.createProgram();
    if (!program) return false;

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      return false;
    }

    gl.useProgram(program);

    const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const positionLoc = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

    glRef.current = gl;
    programRef.current = program;
    startTimeRef.current = Date.now();
    return true;
  }, [createShader]);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    const gl = glRef.current;
    if (!canvas || !gl) return;

    const isMobile = window.innerWidth < 768;
    const dpr = isMobile ? 0.5 : Math.min(window.devicePixelRatio, 1);
    
    const width = Math.floor(window.innerWidth * dpr);
    const height = Math.floor(window.innerHeight * dpr);
    
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
  }, []);

  const render = useCallback(() => {
    if (!isVisibleRef.current) {
      rafRef.current = requestAnimationFrame(render);
      return;
    }

    const gl = glRef.current;
    const program = programRef.current;
    const canvas = canvasRef.current;
    if (!gl || !program || !canvas) return;

    const time = (Date.now() - startTimeRef.current) / 1000;

    const timeLoc = gl.getUniformLocation(program, "time");
    const resLoc = gl.getUniformLocation(program, "resolution");
    const mouseLoc = gl.getUniformLocation(program, "mouse");
    const scrollLoc = gl.getUniformLocation(program, "scroll");

    gl.uniform1f(timeLoc, time);
    gl.uniform2f(resLoc, canvas.width, canvas.height);
    gl.uniform2f(mouseLoc, mouseRef.current.x, mouseRef.current.y);
    gl.uniform1f(scrollLoc, scrollRef.current);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    rafRef.current = requestAnimationFrame(render);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    if (prefersReducedMotion || isMobile) return;

    const initTimer = setTimeout(() => {
      if (!initGL()) return;
      resize();
      setIsReady(true);

      const handleResize = () => resize();
      const handleMouseMove = (e: MouseEvent) => {
        mouseRef.current = {
          x: e.clientX / window.innerWidth,
          y: 1 - e.clientY / window.innerHeight,
        };
      };
      const handleScroll = () => {
        scrollRef.current = window.scrollY;
      };
      const handleVisibility = () => {
        isVisibleRef.current = document.visibilityState === "visible";
      };

      window.addEventListener("resize", handleResize, { passive: true });
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      window.addEventListener("scroll", handleScroll, { passive: true });
      document.addEventListener("visibilitychange", handleVisibility);

      rafRef.current = requestAnimationFrame(render);
    }, 100);

    return () => {
      clearTimeout(initTimer);
      cancelAnimationFrame(rafRef.current);
    };
  }, [initGL, resize, render]);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 w-full h-full pointer-events-none transition-opacity duration-1000 ${isReady ? 'opacity-100' : 'opacity-0'}`}
      style={{ zIndex: -2 }}
      aria-hidden="true"
    />
  );
}
