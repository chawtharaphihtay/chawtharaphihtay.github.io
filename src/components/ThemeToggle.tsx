"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

const themeChangeEvent = "portfolio-theme-change";

function readTheme(): "light" | "dark" {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  window.addEventListener(themeChangeEvent, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(themeChangeEvent, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function serverTheme() { return null; }

export function ThemeToggle() {
  // Both responsive controls read one document theme instead of independent state.
  const theme = useSyncExternalStore(subscribe, readTheme, serverTheme);

  function toggle() {
    const next = readTheme() === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try { window.localStorage.setItem("theme", next); } catch { /* Theme still works without storage. */ }
    window.dispatchEvent(new Event(themeChangeEvent));
  }

  return (
    <button type="button" onClick={toggle} aria-label={theme ? `Switch to ${theme === "light" ? "dark" : "light"} mode` : "Toggle theme"} className="relative flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-line-strong">
      {theme === "dark" ? <Sun aria-hidden="true" size={16} strokeWidth={1.75} /> : <Moon aria-hidden="true" size={16} strokeWidth={1.75} />}
    </button>
  );
}
