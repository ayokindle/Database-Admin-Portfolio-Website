import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

/** The script in index.html sets the first theme before the page is drawn, using the same key. */
const KEY = "theme";
const root = () => document.documentElement;
const current = (): Theme => (root().dataset.theme === "dark" ? "dark" : "light");

function apply(theme: Theme) {
  root().dataset.theme = theme;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = meta.dataset[theme] ?? meta.content;
}

// Storage can be blocked, for example in some private windows. The toggle still works for the visit.
function saved() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function toggleTheme() {
  const next = current() === "dark" ? "light" : "dark";
  apply(next);
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* not remembered */
  }
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), { attributes: true, attributeFilter: ["data-theme"] });
  // Keep following the system setting until the visitor picks a theme.
  const system = matchMedia("(prefers-color-scheme: dark)");
  const follow = () => {
    if (!saved()) apply(system.matches ? "dark" : "light");
  };
  system.addEventListener("change", follow);
  return () => {
    observer.disconnect();
    system.removeEventListener("change", follow);
  };
}

export const useTheme = () => useSyncExternalStore(subscribe, current, (): Theme => "light");
