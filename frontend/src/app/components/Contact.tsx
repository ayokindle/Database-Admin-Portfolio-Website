import { contact, usable } from "@/content";
import { ExternalLink, Section } from "./ui";

export function Contact() {
  return (
    <Section id="contact" title="Contact" intro={contact.intro}>
      <a
        href={`mailto:${contact.email}`}
        className="break-words font-display text-2xl font-semibold text-accent underline decoration-accent/40 underline-offset-8 hover:decoration-accent md:text-4xl"
      >
        {contact.email}
      </a>
      <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-lg">
        {usable(contact.links).map((l) => (
          <ExternalLink key={l.href} href={l.href}>
            {l.label}
          </ExternalLink>
        ))}
      </div>
    </Section>
  );
}
