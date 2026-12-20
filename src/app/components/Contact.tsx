import { ArrowUpRight } from "lucide-react";
import { contact, usable } from "@/content";
import { Section, stagger } from "./ui";

export function Contact() {
  return (
    <Section id="contact" number="06" title="Contact" className="gridded">
      <p className="reveal heading font-bold text-closing leading-[0.92] tracking-[-0.03em] text-balance">
        {contact.closing.split(/\b(build)\b/).map((part, i) => (i % 2 ? <span key={i} className="text-accent">{part}</span> : part))}
      </p>
      <div className="mt-14 grid gap-12 md:mt-24 lg:grid-cols-2 lg:gap-20">
        <div className="reveal">
          <p className="max-w-[40ch] text-lg leading-relaxed text-muted">{contact.intro}</p>
          <a
            href={`mailto:${contact.email}`}
            className="draw-link mt-6 inline-block pb-1 heading text-email leading-tight"
          >
            {contact.email}
          </a>
        </div>
        <ul>
          {usable(contact.links).map((l, i) => (
            <li key={l.href} className="reveal border-b border-border first:border-t" style={stagger(i)}>
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between py-5 heading text-h-3xl transition-[color,padding] duration-300 hover:pl-3 hover:text-accent md:text-h-4xl"
              >
                {l.label}
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowUpRight
                  size={28}
                  strokeWidth={1.25}
                  aria-hidden="true"
                  className="text-muted transition-[color,translate] duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
