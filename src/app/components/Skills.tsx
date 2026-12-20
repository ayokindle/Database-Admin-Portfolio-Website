import { Bot, ChartColumn, CloudCog, CodeXml, PenTool, Shapes, type LucideIcon } from "lucide-react";
import { skillGroups } from "@/content";
import { Section, stagger, Tags } from "./ui";

const TILES: Record<string, { icon: LucideIcon; size: string; big?: boolean }> = {
  Web: { icon: CodeXml, size: "lg:col-span-3" },
  "Cloud & security": { icon: CloudCog, size: "sm:col-span-2 lg:col-span-3 lg:row-span-2", big: true },
  Data: { icon: ChartColumn, size: "lg:col-span-3" },
  AI: { icon: Bot, size: "lg:col-span-2" },
  UX: { icon: PenTool, size: "lg:col-span-4" },
};

export function Skills() {
  return (
    <Section id="skills" number="02" title="Skills">
      <div className="grid grid-flow-dense gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {skillGroups.map((group, i) => {
          const { icon: Icon, size, big } = TILES[group.name] ?? { icon: Shapes, size: "lg:col-span-3", big: false };
          return (
            <div
              key={group.name}
              style={stagger(i % 3)}
              className={`reveal flex flex-col gap-8 rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-muted/60 md:p-8 ${size} ${big ? "gridded overflow-hidden" : ""}`}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className={big ? "text-h-4xl leading-none md:text-h-6xl" : "text-h-3xl leading-none md:text-h-4xl"}>
                  {group.name}
                  {group.learning && <span className="text-muted"> (learning)</span>}
                </h3>
                <Icon size={big ? 40 : 26} strokeWidth={1.25} aria-hidden="true" className="shrink-0 text-accent" />
              </div>
              {big ? (
                <ul aria-label={`${group.name} skills`} className="mt-auto divide-y divide-border">
                  {group.skills.map((s) => (
                    <li key={s} className="py-3 text-lg md:text-xl">
                      {s}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-auto">
                  <Tags items={group.skills} label={`${group.name} skills`} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
