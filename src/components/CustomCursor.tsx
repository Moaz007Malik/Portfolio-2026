"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const ringPosRef = useRef({ x: -100, y: -100 });
  const isReadyRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const isTouchDevice = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    if (isTouchDevice) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let ringRaf: number;
    
    const onPointerMove = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      
      if (!isReadyRef.current) {
        isReadyRef.current = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
        document.body.style.cursor = "none";
      }
    };

    const updateRing = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (!dot || !ring) return;
      
      const dotTransform = dot.style.transform;
      const match = dotTransform.match(/translate3d\(([^,]+)px,\s*([^,]+)px/);
      if (match) {
        const targetX = parseFloat(match[1]);
        const targetY = parseFloat(match[2]);
        
        ringPosRef.current.x += (targetX - ringPosRef.current.x) * 0.4;
        ringPosRef.current.y += (targetY - ringPosRef.current.y) * 0.4;
        
        ring.style.transform = `translate3d(${ringPosRef.current.x}px, ${ringPosRef.current.y}px, 0)`;
      }
      
      ringRaf = requestAnimationFrame(updateRing);
    };

    const onPointerLeave = () => {
      if (dot) dot.style.opacity = "0";
      if (ring) ring.style.opacity = "0";
    };

    const onPointerEnter = () => {
      if (isReadyRef.current) {
        if (dot) dot.style.opacity = "1";
        if (ring) ring.style.opacity = "1";
      }
    };

    let isHovering = false;
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.tagName === "A" || 
                           target.tagName === "BUTTON" ||
                           target.closest("a") ||
                           target.closest("button") ||
                           target.dataset.cursor === "pointer";
      
      if (isInteractive && !isHovering) {
        isHovering = true;
        ring.style.width = "60px";
        ring.style.height = "60px";
        ring.style.marginLeft = "-30px";
        ring.style.marginTop = "-30px";
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.tagName === "A" || 
                           target.tagName === "BUTTON" ||
                           target.closest("a") ||
                           target.closest("button") ||
                           target.dataset.cursor === "pointer";
      
      if (isInteractive && isHovering) {
        isHovering = false;
        ring.style.width = "40px";
        ring.style.height = "40px";
        ring.style.marginLeft = "-20px";
        ring.style.marginTop = "-20px";
      }
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("pointerenter", onPointerEnter);
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    document.addEventListener("mouseout", onMouseOut, { passive: true });
    
    ringRaf = requestAnimationFrame(updateRing);

    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("pointerenter", onPointerEnter);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      cancelAnimationFrame(ringRaf);
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 40,
          height: 40,
          marginLeft: -20,
          marginTop: -20,
          borderRadius: "50%",
          border: "1px solid #c8ff00",
          pointerEvents: "none",
          zIndex: 9998,
          mixBlendMode: "difference",
          opacity: 0,
          willChange: "transform",
        }}
      />
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          marginLeft: -4,
          marginTop: -4,
          borderRadius: "50%",
          backgroundColor: "#c8ff00",
          pointerEvents: "none",
          zIndex: 9999,
          opacity: 0,
          willChange: "transform",
        }}
      />
    </>
  );
}
