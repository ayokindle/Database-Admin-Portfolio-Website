import { about, person } from "@/content";
import { Section, stagger } from "./ui";

export function About() {
  const [lead, ...rest] = about.paragraphs;
  return (
    <Section id="about" number="01" title="About">
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_22rem] lg:gap-20">
        <div>
          <p className="reveal max-w-[32ch] font-display text-[clamp(1.75rem,3.3vw,3rem)] leading-[1.15] md:max-w-[38ch]">
            {lead}
          </p>
          <div className="mt-10 grid gap-6 text-lg leading-relaxed text-muted md:mt-14 md:grid-cols-2 md:gap-12">
            {rest.map((p, i) => (
              <p key={p} className="reveal" style={stagger(i)}>
                {p}
              </p>
            ))}
          </div>
        </div>
        <img
          src={person.photo.src}
          alt={person.photo.alt}
          width={400}
          height={400}
          loading="lazy"
          className="reveal w-52 rounded-xl border border-border lg:w-full"
        />
      </div>
    </Section>
  );
}
