"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { Dict } from "@/lib/i18n";

const KEY = "leviosa-motion";
const EVENT = "leviosa-motion-change";

// The saved choice lives in localStorage; useSyncExternalStore reads it without a hydration mismatch.
const subscribe = (onChange: () => void) => {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};
const isPaused = () => localStorage.getItem(KEY) === "off";

/**
 * Pause / play the looping background animations (drifting clinic tools, pulsing hints).
 * WCAG 2.2.2 asks for a way to pause anything that moves for more than 5 seconds.
 * Sets data-motion="off" on <html>; CSS pauses the animations. The choice is remembered.
 */
export function MotionToggle({ dict }: { dict: Dict }) {
  const paused = useSyncExternalStore(subscribe, isPaused, () => false);

  useEffect(() => {
    document.documentElement.dataset.motion = paused ? "off" : "on";
  }, [paused]);

  function toggle() {
    localStorage.setItem(KEY, paused ? "on" : "off");
    window.dispatchEvent(new Event(EVENT));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={paused}
      className="fixed right-4 bottom-4 z-30 inline-flex min-h-11 items-center gap-2 rounded-pill bg-white/90 px-4 text-sm font-semibold text-ink shadow-[0_8px_24px_-12px_rgb(23_11_59/0.5)] ring-1 ring-line backdrop-blur hover:text-brand"
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 fill-current">
        {paused ? <path d="M6 4.5v11l9-5.5-9-5.5Z" /> : <path d="M5.5 4h3v12h-3zM11.5 4h3v12h-3z" />}
      </svg>
      {paused ? dict.common.playMotion : dict.common.pauseMotion}
    </button>
  );
}
