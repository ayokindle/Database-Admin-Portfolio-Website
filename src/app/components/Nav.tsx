import { useState } from "react";
import { Menu, X } from "lucide-react";
import { person } from "@/content";
import { StatusBar } from "./StatusBar";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Playground", href: "#playground" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="pointer-events-none sticky top-0 z-40"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <nav
        aria-label="Main"
        className="pointer-events-auto border-b border-border bg-background/90 backdrop-blur-md"
      >
        <div className="mx-auto max-w-[84rem] px-5 sm:px-8">
          <div className="flex h-16 items-center justify-between">
            <a href="#main" className="heading text-h-2xl">
              {person.name}
            </a>
            <div className="flex items-center gap-2 md:gap-7">
              <ul className="hidden gap-7 md:flex">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="draw py-1 text-[0.95rem] text-muted transition-colors hover:text-foreground">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-label="Menu"
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="rounded-md border border-border p-2.5 md:hidden"
              >
                {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              </button>
            </div>
          </div>
          <ul id="mobile-menu" hidden={!open} className="pb-4 md:hidden">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block py-2 heading text-h-3xl">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <StatusBar />
    </header>
  );
}
