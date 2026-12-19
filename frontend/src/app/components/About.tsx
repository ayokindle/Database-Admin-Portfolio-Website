import { about, person } from "@/content";
import { Section } from "./ui";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid items-start gap-8 md:grid-cols-[260px_1fr] md:gap-14">
        <img
          src={person.photo.src}
          alt={person.photo.alt}
          width={400}
          height={400}
          loading="lazy"
          className="w-44 rounded-xl md:w-full"
        />
        <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}
