"use client";

import { useEffect, useRef } from "react";
import { FluidSim, type FluidOptions } from "./fluid";
import { usePrefs } from "./prefs";

interface Props {
  className?: string;
  /** Becomes true when the canvas should drop its opening ink (e.g. after the preloader). */
  active?: boolean;
  /** Random drops while nobody is interacting. */
  ambient?: boolean;
  /** Seconds of quiet before ambient drops start. */
  ambientDelay?: number;
  interactive?: boolean;
  options?: FluidOptions;
  strength?: number;
  /** Seed drops as [x, y, amount, vx?, vy?] in 0–1 UV space. */
  seeds?: number[][];
  /** Force white smoke (portrait overlay), ignoring theme ink color. */
  tone?: "theme" | "white";
}

const INK = {
  light: { ink: [0.05, 0.05, 0.07], sheen: [0.92, 0.92, 0.9] },
  dark: { ink: [0.96, 0.85, 0.64], sheen: [0.96, 0.85, 0.64] },
} as const;

/** Matches `--background` in globals.css for portrait smoke. */
const PAPER = {
  light: [233 / 255, 233 / 255, 230 / 255],
  dark: [15 / 255, 15 / 255, 15 / 255],
} as const;

export default function InkFluid({
  className = "",
  active = true,
  ambient = true,
  ambientDelay = 2.5,
  interactive = true,
  options,
  strength = 0.88,
  seeds,
  tone = "theme",
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const simRef = useRef<FluidSim | null>(null);
  const dropRef = useRef<() => void>(() => {});
  const { theme, motion } = usePrefs();
  const motionRef = useRef(motion);
  const optionsRef = useRef(options);
  const seedsRef = useRef(seeds);
  const toneRef = useRef(tone);
  const settingsRef = useRef({ ambient, ambientDelay, interactive });

  useEffect(() => {
    settingsRef.current = { ambient, ambientDelay, interactive };
  }, [ambient, ambientDelay, interactive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const sim = FluidSim.create(canvas, optionsRef.current);
    if (!sim) {
      wrap.dataset.fallback = "true";
      return;
    }
    simRef.current = sim;
    sim.strength = strength;
    const paperTone = toneRef.current === "white";
    sim.white = paperTone;
    sim.dark = theme === "dark" && !paperTone;
    if (paperTone) {
      const paper = [...PAPER[theme]];
      sim.inkColor = paper;
      sim.sheenColor = paper;
    }

    let raf = 0;
    let visible = true;
    let last = performance.now();
    let lastInteraction = 0;
    let nextAmbient = 0;
    let prev: { x: number; y: number } | null = null;
    let pointerDown = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (sim.resize(canvas.clientWidth * dpr, canvas.clientHeight * dpr)) sim.render();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    const seedList = seedsRef.current;
    if (seedList?.length) {
      for (const s of seedList) {
        sim.addDrop(s[0], s[1], s[2] ?? 0.7, s[3] ?? 0, s[4] ?? 0);
      }
      // Stretch seeds into wisps before the first visible frame (vandana settle)
      sim.settle(motionRef.current ? 24 : 120);
      sim.render();
    }

    const ambientDrop = () => {
      const angle = Math.random() * Math.PI * 2;
      sim.addDrop(
        0.18 + Math.random() * 0.64,
        0.2 + Math.random() * 0.55,
        0.5 + Math.random() * 0.4,
        Math.cos(angle) * 0.003,
        Math.sin(angle) * 0.003
      );
    };

    dropRef.current = () => {
      // Only seed if the caller didn't already pass seeds
      if (seedsRef.current?.length) return;
      sim.addDrop(0.36, 0.58, 0.7, 0.003, -0.002);
      sim.addDrop(0.64, 0.42, 0.55, -0.002, 0.003);
      sim.settle(18);
      sim.render();
    };

    const locate = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = 1 - (e.clientY - rect.top) / rect.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) return null;
      return { x, y, px: e.clientX, py: e.clientY, w: rect.width, h: rect.height };
    };

    const onMove = (e: PointerEvent) => {
      if (!settingsRef.current.interactive || !motionRef.current || !visible) return;
      const p = locate(e);
      if (!p) {
        prev = null;
        sim.clearMouse();
        return;
      }
      let amount = 0;
      let vx = 0;
      let vy = 0;
      if (prev) {
        vx = (p.px - prev.x) / p.w;
        vy = -((p.py - prev.y) / p.h);
        const speed = Math.hypot(vx, vy);
        // Match vandana stir amounts
        amount = pointerDown
          ? 0.09
          : 0.035 * Math.min(1, speed * 40);
      }
      const radius = pointerDown ? 0.035 : 0.016;
      sim.setMouse(p.x, p.y, vx, vy, amount, radius);
      prev = { x: p.px, y: p.py };
      lastInteraction = performance.now();
    };

    const onDown = (e: PointerEvent) => {
      if (!settingsRef.current.interactive || !motionRef.current) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, input, textarea, select, label")) return;
      const p = locate(e);
      if (!p) return;
      pointerDown = true;
      sim.addDrop(p.x, p.y, 0.7, 0, 0);
      lastInteraction = performance.now();
    };

    const onUp = () => {
      pointerDown = false;
    };

    const onLeave = () => {
      prev = null;
      pointerDown = false;
      sim.clearMouse();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || !motionRef.current || document.hidden) {
        last = now;
        return;
      }
      last = now;

      const { ambient: ambientOn, ambientDelay: delay } = settingsRef.current;
      if (ambientOn && now - lastInteraction > delay * 1000 && now > nextAmbient) {
        ambientDrop();
        nextAmbient = now + 2800 + Math.random() * 2600;
      }

      sim.step();
      sim.render();
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      sim.destroy();
      simRef.current = null;
    };
    // theme read once for dark flag; live updates happen in the theme effect
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [strength]);

  useEffect(() => {
    motionRef.current = motion;
  }, [motion]);

  useEffect(() => {
    toneRef.current = tone;
    const sim = simRef.current;
    if (!sim) return;
    sim.white = tone === "white";
    if (tone === "white") {
      const paper = [...PAPER[theme]];
      sim.inkColor = paper;
      sim.sheenColor = paper;
      sim.dark = false;
    } else {
      const colors = INK[theme];
      sim.inkColor = [...colors.ink];
      sim.sheenColor = [...colors.sheen];
      sim.dark = theme === "dark";
    }
    sim.render();
  }, [theme, tone]);

  useEffect(() => {
    if (!active) return;
    const id = window.setTimeout(() => dropRef.current(), 60);
    return () => window.clearTimeout(id);
  }, [active]);

  return (
    <div ref={wrapRef} aria-hidden className={`group pointer-events-none ${className}`}>
      <canvas ref={canvasRef} className="block h-full w-full group-data-[fallback]:hidden" />
      <div className="absolute left-1/2 top-1/2 hidden h-[36vmin] w-[36vmin] -translate-x-1/2 -translate-y-1/2 blur-2xl group-data-[fallback]:block">
        <div className="ink-blob h-full w-full bg-foreground/80" />
      </div>
    </div>
  );
}
