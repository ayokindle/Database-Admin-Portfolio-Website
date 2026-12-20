import { playground } from "@/content";
import { Terminal } from "../terminal/Terminal";
import { Section } from "./ui";

export function Playground() {
  return (
    <Section id="playground" number="04" title="Playground" className="gridded">
      <p className="reveal mb-12 max-w-[46ch] text-lead font-medium leading-[1.25] tracking-[-0.015em] md:mb-16">
        {playground.intro}
      </p>
      <Terminal />
    </Section>
  );
}
