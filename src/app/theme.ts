import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

/** Dark is the default, set in index.html. A script there restores a saved choice, using the same key. */
const KEY = "theme";
const root = () => document.documentElement;
const current = (): Theme => (root().dataset.theme === "light" ? "light" : "dark");

export function toggleTheme() {
  const next = current() === "dark" ? "light" : "dark";
  root().dataset.theme = next;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = meta.dataset[next] ?? meta.content;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // Storage can be blocked, for example in some private windows. The toggle still works for the visit.
  }
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export const useTheme = () => useSyncExternalStore(subscribe, current, (): Theme => "dark");
