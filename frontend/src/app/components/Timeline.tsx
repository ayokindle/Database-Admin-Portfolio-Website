import { experience, usable, years } from "@/content";
import { ExternalLink, Section } from "./ui";

export function Timeline() {
  return (
    <Section id="experience" title="Experience">
      <ol className="divide-y divide-border">
        {experience.map((e) => (
          <li key={e.title} className="grid gap-1 py-6 first:pt-0 last:pb-0 md:grid-cols-[180px_1fr] md:gap-8">
            <p className="font-medium tabular-nums text-accent">{years(e)}</p>
            <div>
              <h3 className="text-xl font-semibold">{e.title}</h3>
              <p className="mt-0.5 text-muted">{e.organisation}</p>
              <p className="mt-3 max-w-[62ch] leading-relaxed">{e.summary}</p>
              {usable(e.link ? [e.link] : []).map((l) => (
                <p key={l.href} className="mt-2">
                  <ExternalLink href={l.href}>{l.label}</ExternalLink>
                </p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
