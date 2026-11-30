"use client";

import { useEffect, type RefObject } from "react";
import { usePrefs } from "./prefs";

/**
 * Vandana-style letter lift: nearby `.split-char` glyphs push away from the
 * cursor with a soft gaussian falloff. Listens on window so it still works
 * when the section content is `pointer-events-none`.
 */
export function useLetterLift(
  rootRef: RefObject<HTMLElement | null>,
  selector = ".split-char"
) {
  const { motion } = usePrefs();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let mx = -1e4;
    let my = -1e4;
    let raf = 0;
    let visible = true;

    const clear = () => {
      root.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        el.style.translate = "";
      });
    };

    const lift = () => {
      raf = 0;
      if (!motion || !visible) {
        clear();
        return;
      }

      const sample =
        root.querySelector<HTMLElement>(`.display ${selector}`) ||
        root.querySelector<HTMLElement>(selector) ||
        root.querySelector<HTMLElement>(".display");
      const size = sample ? parseFloat(getComputedStyle(sample).fontSize) || 48 : 48;

      root.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        const b = el.getBoundingClientRect();
        const dx = b.left + b.width / 2 - mx;
        const dy = b.top + b.height / 2 - my;
        const d = Math.sqrt(dx * dx + dy * dy);
        const k = Math.exp((-d * d) / (size * size * 1.6));
        el.style.translate = `${((dx / (d + 1)) * k * size * 0.08).toFixed(1)}px ${(-k * size * 0.14).toFixed(1)}px`;
      });
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(lift);
    };
    const onLeave = () => {
      mx = my = -1e4;
      if (!raf) raf = requestAnimationFrame(lift);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) clear();
    });
    io.observe(root);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      clear();
    };
  }, [rootRef, selector, motion]);
}
