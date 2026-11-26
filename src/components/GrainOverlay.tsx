"use client";

import { useEffect, useRef, useState } from "react";

export default function GrainOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const isVisibleRef = useRef(true);
  const frameCountRef = useRef(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    if (prefersReducedMotion || isMobile) return;

    const initTimer = setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d", { alpha: true });
      if (!ctx) return;

      const resize = () => {
        canvas.width = Math.floor(window.innerWidth * 0.25);
        canvas.height = Math.floor(window.innerHeight * 0.25);
      };

      const generateGrain = () => {
        frameCountRef.current++;
        
        if (!isVisibleRef.current || frameCountRef.current % 3 !== 0) {
          rafRef.current = requestAnimationFrame(generateGrain);
          return;
        }

        const imageData = ctx.createImageData(canvas.width, canvas.height);
        const data = imageData.data;
        const len = data.length;
        
        for (let i = 0; i < len; i += 4) {
          const grain = Math.random() * 20;
          data[i] = grain;
          data[i + 1] = grain;
          data[i + 2] = grain;
          data[i + 3] = 25;
        }
        
        ctx.putImageData(imageData, 0, 0);
        rafRef.current = requestAnimationFrame(generateGrain);
      };

      const handleVisibility = () => {
        isVisibleRef.current = document.visibilityState === "visible";
      };

      resize();
      setIsReady(true);
      window.addEventListener("resize", resize, { passive: true });
      document.addEventListener("visibilitychange", handleVisibility);
      
      rafRef.current = requestAnimationFrame(generateGrain);

      return () => {
        window.removeEventListener("resize", resize);
        document.removeEventListener("visibilitychange", handleVisibility);
        cancelAnimationFrame(rafRef.current);
      };
    }, 200);

    return () => {
      clearTimeout(initTimer);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 w-full h-full pointer-events-none mix-blend-overlay transition-opacity duration-500 ${isReady ? 'opacity-100' : 'opacity-0'}`}
      style={{ zIndex: -1, opacity: isReady ? 0.35 : 0, imageRendering: 'pixelated' }}
      aria-hidden="true"
    />
  );
}
