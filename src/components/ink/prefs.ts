"use client";

import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

export interface Prefs {
  theme: Theme;
  motion: boolean;
}

const serverSnapshot: Prefs = { theme: "light", motion: true };
let snapshot: Prefs | null = null;
const listeners = new Set<() => void>();

function readFromDocument(): Prefs {
  const root = document.documentElement;
  return {
    theme: root.classList.contains("dark") ? "dark" : "light",
    motion: root.dataset.motion !== "off",
  };
}

function getSnapshot(): Prefs {
  if (!snapshot) snapshot = readFromDocument();
  return snapshot;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function update(next: Partial<Prefs>) {
  snapshot = { ...getSnapshot(), ...next };
  const root = document.documentElement;
  root.classList.toggle("dark", snapshot.theme === "dark");
  root.dataset.motion = snapshot.motion ? "on" : "off";
  try {
    localStorage.setItem("theme", snapshot.theme);
    localStorage.setItem("motion", snapshot.motion ? "on" : "off");
  } catch {}
  listeners.forEach((listener) => listener());
}

export function setTheme(theme: Theme) {
  update({ theme });
}

export function setMotion(motion: boolean) {
  update({ motion });
}

export function usePrefs(): Prefs {
  return useSyncExternalStore(subscribe, getSnapshot, () => serverSnapshot);
}
