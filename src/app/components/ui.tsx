import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

/** Position in a group, so its items slide in one after another. */
export const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

export function Section({
  id,
  number,
  title,
  className = "",
  children,
}: {
  id: string;
  number: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-20 md:py-32 ${className}`}>
      <div className="mx-auto max-w-[84rem] px-5 sm:px-8">
        <h2
          id={`${id}-title`}
          className="mb-12 flex items-center gap-5 text-sm text-foreground md:mb-20"
        >
          <span>
            <span className="text-accent">{number}</span> <span className="text-muted">/</span> {title}
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-border" />
        </h2>
        {children}
      </div>
    </section>
  );
}

export function Tags({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded border border-highlight/45 bg-highlight/8 px-2.5 py-1 text-[0.8125rem] text-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="draw-link inline-flex items-center gap-1 py-1">
      {children}
      <ArrowUpRight size={16} aria-hidden="true" className="text-accent" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** The top of a terminal window. */
export function WindowBar() {
  return (
    <div aria-hidden="true" className="flex items-center gap-2 border-b border-border bg-raised px-4 py-3">
      <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
      <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
      <span className="h-3 w-3 rounded-full bg-[#28C840]" />
      <span className="ml-3 font-mono text-xs text-muted">ayo@portfolio: ~</span>
    </div>
  );
}

/** Makes a command look like a key on a keyboard. */
export const keycap =
  "rounded-md border border-b-[3px] border-border bg-raised px-3 py-1.5 font-mono text-[0.8125rem] transition-[color,border-color,translate] hover:border-highlight hover:text-highlight active:translate-y-0.5";
