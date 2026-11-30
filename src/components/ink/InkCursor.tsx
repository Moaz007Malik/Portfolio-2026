"use client";

import { useEffect, useRef } from "react";
import { usePrefs } from "./prefs";

export default function InkCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const { motion } = usePrefs();

  useEffect(() => {
    if (!motion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dot = dotRef.current;
    if (!dot) return;

    const root = document.documentElement;
    root.classList.add("has-ink-cursor");

    const pos = { x: -100, y: -100, tx: -100, ty: -100 };
    let raf = 0;
    let running = false;

    const render = () => {
      pos.x += (pos.tx - pos.x) * 0.3;
      pos.y += (pos.ty - pos.y) * 0.3;
      dot.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      const settled = Math.abs(pos.tx - pos.x) < 0.1 && Math.abs(pos.ty - pos.y) < 0.1;
      if (settled) {
        running = false;
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(render);
    };

    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(render);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pos.tx = e.clientX;
      pos.ty = e.clientY;
      dot.dataset.visible = "true";
      kick();
    };
    const onOver = (e: Event) => {
      const target = e.target as HTMLElement | null;
      dot.dataset.hover = target?.closest("a, button, [data-cursor='pointer'], input, textarea, select, label")
        ? "true"
        : "false";
    };
    const onLeave = () => {
      dot.dataset.visible = "false";
    };
    const onDown = () => (dot.dataset.down = "true");
    const onUp = () => (dot.dataset.down = "false");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-ink-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [motion]);

  if (!motion) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden
      data-visible="false"
      className="group pointer-events-none fixed left-0 top-0 z-[9999] hidden mix-blend-difference [@media(hover:hover)_and_(pointer:fine)]:block"
    >
      <div className="-ml-[6px] -mt-[6px] h-3 w-3 rounded-full bg-white opacity-0 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[visible=true]:opacity-100 group-data-[hover=true]:scale-[4] group-data-[down=true]:scale-75" />
    </div>
  );
}
