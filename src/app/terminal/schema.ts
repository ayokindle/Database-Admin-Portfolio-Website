import { experience, projects, skillGroups, usable } from "@/content";

type Value = string | number | null;
export type Table = { name: string; columns: [name: string, type: string][]; rows: Value[][] };

/** The SQL tables, built from the same content the page shows. */
export const tables: Table[] = [
  {
    name: "projects",
    columns: [
      ["id", "INTEGER PRIMARY KEY"],
      ["title", "TEXT"],
      ["status", "TEXT"],
      ["note", "TEXT"],
      ["tech", "TEXT"],
      ["summary", "TEXT"],
      ["url", "TEXT"],
    ],
    rows: projects.map((p, i) => [
      i + 1,
      p.title,
      p.state,
      p.note ?? null,
      p.tech.join(", "),
      p.summary,
      usable(p.links)[0]?.href ?? null,
    ]),
  },
  {
    name: "skills",
    columns: [
      ["id", "INTEGER PRIMARY KEY"],
      ["category", "TEXT"],
      ["name", "TEXT"],
      ["learning", "INTEGER"],
    ],
    rows: skillGroups
      .flatMap((g) => g.skills.map((name) => ({ category: g.name, name, learning: g.learning ? 1 : 0 })))
      .map((s, i) => [i + 1, s.category, s.name, s.learning]),
  },
  {
    name: "experience",
    columns: [
      ["id", "INTEGER PRIMARY KEY"],
      ["title", "TEXT"],
      ["organisation", "TEXT"],
      ["start_year", "INTEGER"],
      ["end_year", "INTEGER"],
      ["kind", "TEXT"],
      ["summary", "TEXT"],
    ],
    rows: experience.map((e, i) => [i + 1, e.title, e.organisation, e.start, e.end, e.kind, e.summary]),
  },
];
