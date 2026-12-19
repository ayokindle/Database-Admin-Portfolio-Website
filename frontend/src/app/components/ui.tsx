import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-border py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight md:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-[62ch] leading-relaxed text-muted">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

export function Tags({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-raised px-2.5 py-1 text-sm text-foreground">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 py-1 font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
    >
      {children}
      <ArrowUpRight size={16} aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export const primaryButton =
  "inline-flex items-center justify-center rounded-lg bg-accent px-5 py-3 font-semibold text-background transition-colors hover:bg-foreground";

export const secondaryButton =
  "inline-flex items-center justify-center rounded-lg border border-border px-5 py-3 font-semibold transition-colors hover:border-accent hover:text-accent";
