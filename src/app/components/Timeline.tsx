import { experience, usable, years } from "@/content";
import { ExternalLink, Section } from "./ui";

export function Timeline() {
  return (
    <Section id="experience" number="05" title="Experience">
      <div className="timeline relative">
        <div aria-hidden="true" className="absolute inset-y-2 left-[4.5px] w-[2px] bg-border md:left-[calc(11rem+4.5px)]">
          <div className="timeline-fill h-full w-full bg-accent" />
        </div>
        <ol className="space-y-14 md:space-y-20">
          {experience.map((e) => (
            <li key={e.title} className="relative pl-9 md:grid md:grid-cols-[11rem_1fr] md:pl-0">
              <span
                aria-hidden="true"
                className="absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border border-accent bg-background md:left-[11rem] md:top-3"
              />
              <p className="font-medium text-sm tabular-nums text-accent md:pt-2">{years(e)}</p>
              <div className="reveal mt-3 md:mt-0 md:pl-14">
                <h3 className="text-h-3xl leading-tight md:text-h-5xl md:leading-[1.05]">{e.title}</h3>
                <p className="mt-3 text-foreground">{e.organisation}</p>
                <p className="mt-2 max-w-[60ch] text-lg leading-relaxed text-muted">{e.summary}</p>
                {usable(e.link ? [e.link] : []).map((l) => (
                  <p key={l.href} className="mt-4">
                    <ExternalLink href={l.href}>{l.label}</ExternalLink>
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
