import { playground } from "@/content";
import { Terminal } from "../terminal/Terminal";
import { Section } from "./ui";

export function Playground() {
  return (
    <Section id="playground" number="04" title="Playground" className="gridded">
      <p className="reveal mb-12 max-w-[46ch] font-display text-[clamp(1.75rem,3.3vw,3rem)] leading-[1.15] md:mb-16">
        {playground.intro}
      </p>
      <Terminal />
    </Section>
  );
}
