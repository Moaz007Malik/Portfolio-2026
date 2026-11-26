"use client";

import { useEffect, useRef, useMemo } from "react";
import { gsap } from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const isHoveringRef = useRef(false);
  const isHiddenRef = useRef(true);

  const isTouchDevice = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  }, []);

  useEffect(() => {
    if (isTouchDevice) return;

    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;
    if (!cursor || !cursorDot) return;

    const ringQuickX = gsap.quickTo(cursor, "x", { duration: 0.12, ease: "power2.out" });
    const ringQuickY = gsap.quickTo(cursor, "y", { duration: 0.12, ease: "power2.out" });

    const onPointerMove = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      cursorDot.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      ringQuickX(x);
      ringQuickY(y);

      if (isHiddenRef.current) {
        isHiddenRef.current = false;
        cursor.style.opacity = "1";
        cursorDot.style.opacity = "1";
      }
    };

    const onPointerEnter = () => {
      isHiddenRef.current = false;
      cursor.style.opacity = "1";
      cursorDot.style.opacity = "1";
    };

    const onPointerLeave = () => {
      isHiddenRef.current = true;
      cursor.style.opacity = "0";
      cursorDot.style.opacity = "0";
    };

    const handleHoverStart = (e: Event) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.dataset.cursor === "pointer"
      ) {
        if (!isHoveringRef.current) {
          isHoveringRef.current = true;
          cursor.style.transform = "scale(1.5)";
        }
      }
    };

    const handleHoverEnd = () => {
      if (isHoveringRef.current) {
        isHoveringRef.current = false;
        cursor.style.transform = "scale(1)";
      }
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerenter", onPointerEnter);
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("mouseover", handleHoverStart, { passive: true });
    document.addEventListener("mouseout", handleHoverEnd, { passive: true });

    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerenter", onPointerEnter);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("mouseover", handleHoverStart);
      document.removeEventListener("mouseout", handleHoverEnd);
    };
  }, [isTouchDevice]);

  if (isTouchDevice) return null;

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-10 h-10 -ml-5 -mt-5 rounded-full border border-accent pointer-events-none z-[9998] mix-blend-difference"
        style={{
          willChange: "transform",
          transform: "scale(1)",
          opacity: 0,
          transition: "transform 0.15s ease-out, opacity 0.2s ease-out",
        }}
      />
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-accent pointer-events-none z-[9999]"
        style={{
          willChange: "transform",
          transform: "translate3d(-100px, -100px, 0)",
          opacity: 0,
          transition: "opacity 0.2s ease-out",
        }}
      />
    </>
  );
}
