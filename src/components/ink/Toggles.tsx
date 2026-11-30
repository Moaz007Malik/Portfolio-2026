"use client";

import { setMotion, setTheme, usePrefs } from "./prefs";

export function MotionToggle({ className = "" }: { className?: string }) {
  const { motion } = usePrefs();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={motion}
      aria-label="Motion"
      onClick={() => setMotion(!motion)}
      className={`label group inline-flex items-center gap-2.5 ${className}`}
    >
      <span aria-hidden className="relative overflow-hidden">
        <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
          Motion
        </span>
        <span className="absolute inset-0 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
          Motion
        </span>
      </span>
      <span className="relative inline-flex h-[14px] w-[26px] items-center rounded-full border border-current">
        <span
          className={`absolute h-[8px] w-[8px] rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            motion ? "translate-x-[14px]" : "translate-x-[2px] opacity-40"
          }`}
        />
      </span>
    </button>
  );
}

export function ThemeToggle() {
  const { theme } = usePrefs();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="group fixed bottom-5 right-5 z-[80] flex h-9 w-[68px] items-center rounded-full bg-background p-1 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.55)] ring-1 ring-border transition-colors duration-700"
    >
      <span className="sr-only">{dark ? "Back to paper" : "Add some sparkle"}</span>
      <span
        aria-hidden
        className={`tgl-marble relative flex h-7 w-7 items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          dark ? "translate-x-[32px]" : "translate-x-0"
        }`}
      >
        <span className="ink-blob absolute inset-0 rounded-full bg-[radial-gradient(circle_at_34%_30%,#55555d_0%,#151517_45%,#000_100%)] shadow-[inset_-2px_-3px_6px_rgba(255,255,255,0.12),inset_2px_3px_6px_rgba(0,0,0,0.55)]" />
        <span
          className={`relative h-2 w-2 rounded-full bg-background/90 transition-transform duration-700 ${
            dark ? "scale-0" : "scale-100"
          }`}
        />
      </span>
      {!dark && (
        <span aria-hidden className="pointer-events-none absolute right-2.5 flex gap-1 opacity-40">
          <span className="h-1 w-1 rounded-full bg-foreground" />
          <span className="h-1 w-1 rounded-full bg-foreground" />
        </span>
      )}
    </button>
  );
}
