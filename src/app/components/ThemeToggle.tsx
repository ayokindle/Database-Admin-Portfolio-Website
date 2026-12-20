import { Moon, Sun } from "lucide-react";
import { toggleTheme, useTheme } from "../theme";

export function ThemeToggle() {
  const theme = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Dark theme"
      aria-pressed={theme === "dark"}
      title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className="rounded-md border border-border p-2.5 transition-colors hover:border-highlight"
    >
      {/* Chosen in CSS, so the right icon shows before the page's JavaScript runs. */}
      <Sun size={20} aria-hidden="true" className="hidden dark:block" />
      <Moon size={20} aria-hidden="true" className="dark:hidden" />
    </button>
  );
}
