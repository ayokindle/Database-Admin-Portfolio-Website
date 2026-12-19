import { skillGroups } from "@/content";
import { Section, Tags } from "./ui";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {skillGroups.map((group, i) => (
          <div
            key={group.name}
            className={`rounded-xl border border-border bg-surface p-6 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
          >
            <h3 className="mb-4 text-xl font-semibold">
              {group.name}
              {group.learning && <span className="font-sans text-base font-normal text-muted"> (learning)</span>}
            </h3>
            <Tags items={group.skills} label={`${group.name} skills`} />
          </div>
        ))}
      </div>
    </Section>
  );
}
