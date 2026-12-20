import { Bot, ChartColumn, CloudCog, CodeXml, PenTool, Shapes, type LucideIcon } from "lucide-react";
import { skillGroups } from "@/content";
import { Section, stagger, Tags } from "./ui";

const TILES: Record<string, { icon: LucideIcon; size: string }> = {
  Web: { icon: CodeXml, size: "lg:col-span-3" },
  "Cloud & security": { icon: CloudCog, size: "lg:col-span-3" },
  Data: { icon: ChartColumn, size: "lg:col-span-2" },
  AI: { icon: Bot, size: "lg:col-span-2" },
  UX: { icon: PenTool, size: "sm:col-span-2" },
};

export function Skills() {
  return (
    <Section id="skills" number="02" title="Skills">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {skillGroups.map((group, i) => {
          const { icon: Icon, size } = TILES[group.name] ?? { icon: Shapes, size: "lg:col-span-2" };
          return (
            <div
              key={group.name}
              style={stagger(i % 3)}
              className={`reveal flex flex-col gap-6 rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-muted/60 md:gap-8 md:p-8 ${size}`}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-h-3xl leading-none md:text-h-4xl">
                  {group.name}
                  {group.learning && <span className="text-muted"> (learning)</span>}
                </h3>
                <Icon size={26} strokeWidth={1.25} aria-hidden="true" className="shrink-0 text-accent" />
              </div>
              <Tags items={group.skills} label={`${group.name} skills`} />
            </div>
          );
        })}
      </div>
    </Section>
  );
}
