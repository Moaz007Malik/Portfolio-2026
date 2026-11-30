"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface Props {
  name: string;
  onComplete: () => void;
}

export default function InkPreloader({ name, onComplete }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [first, ...rest] = name.split(" ");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const seen = sessionStorage.getItem("ink-preloaded") === "1";
    sessionStorage.setItem("ink-preloaded", "1");
    document.documentElement.style.overflow = "hidden";

    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.documentElement.style.overflow = "";
          onComplete();
        },
      });

      if (seen) {
        tl.to(root, { autoAlpha: 0, duration: 0.5, ease: "power2.out" });
        return;
      }

      tl.from(".pl-reveal", { yPercent: 110, duration: 0.9, ease: "expo.out", stagger: 0.06 })
        .from(".pl-blob", { scale: 0, duration: 1.2, ease: "expo.out" }, 0)
        .to(
          counter,
          {
            value: 100,
            duration: 2,
            ease: "power2.inOut",
            onUpdate: () => {
              if (countRef.current) countRef.current.textContent = String(Math.round(counter.value)).padStart(3, "0");
            },
          },
          0.15
        )
        .add(() => {}, "+=0.15")
        .to(".pl-reveal", { yPercent: -110, duration: 0.7, ease: "expo.in", stagger: 0.04 })
        .to(".pl-blob", { scale: 0.05, duration: 0.8, ease: "expo.in" }, "<")
        .to(root, { autoAlpha: 0, duration: 0.6, ease: "power2.out" }, "-=0.15");
    }, root);

    return () => {
      ctx.revert();
      document.documentElement.style.overflow = "";
    };
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex select-none flex-col justify-between bg-background p-5 text-foreground md:p-8"
      aria-label="Loading"
      role="status"
    >
      <div className="label leading-[1.35]">
        <span className="line-mask">
          <span className="pl-reveal block">{first}</span>
        </span>
        <span className="line-mask">
          <span className="pl-reveal block">{rest.join(" ")}</span>
        </span>
      </div>

      <div className="pl-blob pointer-events-none absolute left-1/2 top-1/2 h-[34vmin] w-[34vmin] -translate-x-1/2 -translate-y-1/2">
        <div className="ink-blob h-full w-full bg-foreground" />
      </div>

      <div className="flex items-end justify-between">
        <span className="line-mask">
          <span ref={countRef} className="pl-reveal display block text-[26vw] tabular-nums md:text-[16vw]">
            000
          </span>
        </span>
        <span className="line-mask pb-2 md:pb-5">
          <span className="pl-reveal label block">
            <span className="t-ink">Stirring the ink</span>
            <span className="t-dark">Stirring the champagne</span>
          </span>
        </span>
      </div>
    </div>
  );
}
