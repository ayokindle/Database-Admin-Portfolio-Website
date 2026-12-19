import { playground } from "@/content";
import { Terminal } from "../terminal/Terminal";
import { Section } from "./ui";

export function Playground() {
  return (
    <Section id="playground" title="Playground" intro={playground.intro}>
      <Terminal />
    </Section>
  );
}
