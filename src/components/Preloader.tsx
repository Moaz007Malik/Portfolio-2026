"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const duration = 2500;
    const startTime = Date.now();

    const updateCounter = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounter(Math.floor(eased * 100));

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    };

    requestAnimationFrame(updateCounter);

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      },
    });

    tl.to(textRef.current, {
      y: -20,
      opacity: 0,
      duration: 0.5,
      delay: 2.6,
      ease: "power2.inOut",
    })
      .to(
        preloaderRef.current,
        {
          yPercent: -100,
          duration: 1,
          ease: "power4.inOut",
        },
        "-=0.3"
      );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[9999] bg-background flex items-center justify-center"
    >
      <div ref={textRef} className="text-center">
        <div className="overflow-hidden mb-4">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter animate-[slideUp_0.8s_ease-out_forwards]">
            <span className="text-accent">M</span>oaz{" "}
            <span className="text-accent">M</span>unawar
          </h1>
        </div>
        <div className="overflow-hidden">
          <p className="text-muted text-lg tracking-widest uppercase animate-[slideUp_0.8s_ease-out_0.2s_forwards] opacity-0">
            Full Stack Engineer
          </p>
        </div>
        <div className="mt-8">
          <span
            ref={counterRef}
            className="text-8xl md:text-9xl font-bold text-accent/20 tabular-nums"
          >
            {counter}
          </span>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
