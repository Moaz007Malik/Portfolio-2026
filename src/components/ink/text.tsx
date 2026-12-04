"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/** Splits text into per-character spans (kept per word so lines still wrap at spaces). */
export function SplitChars({
  text,
  className = "",
  wordClassName = "",
  /** When false, skip sr-only text (parent heading already exposes plain copy). */
  accessible = true,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  accessible?: boolean;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {/* Plain text for crawlers — split-letter spans are aria-hidden */}
      {accessible ? <span className="sr-only">{text}</span> : null}
      <span aria-hidden>
        {words.map((word, wi) => (
          <span key={wi} className={`inline-block whitespace-nowrap ${wordClassName}`}>
            {Array.from(word).map((char, ci) => (
              <span key={ci} className="split-char">
                {char}
              </span>
            ))}
            {wi < words.length - 1 && <span className="split-char">&nbsp;</span>}
          </span>
        ))}
      </span>
    </span>
  );
}

interface FitProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Upper bound in px. */
  max?: number;
  /** Fraction of the container width the widest line may use. */
  fill?: number;
}

/**
 * Scales its font-size so the widest `[data-fit-line]` child fills the container width.
 */
export function FitText({ children, className = "", style, max = 420, fill = 1 }: FitProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fit = () => {
      const lines = el.querySelectorAll<HTMLElement>("[data-fit-line]");
      if (!lines.length) return;
      const current = parseFloat(getComputedStyle(el).fontSize) || 100;
      const widest = Math.max(...Array.from(lines, (line) => line.scrollWidth));
      if (!widest) return;
      const next = Math.min(max, (current * el.clientWidth * fill) / widest);
      el.style.fontSize = `${next}px`;
    };

    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [max, fill]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

export function SectionLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`label flex items-center gap-3 ${className}`}>
      <span className="h-px w-10 bg-current" />
      <span>{children}</span>
    </div>
  );
}
