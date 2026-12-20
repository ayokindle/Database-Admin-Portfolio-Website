import { projects } from "@/content";
import { tables } from "./schema";

export type Mode = "shell" | "sql";

export const COMMANDS = ["help", "whoami", "ls projects", "open", "skills", "cv", "contact", "sql", "clear"];

const SQL_WORDS = [
  ..."SELECT FROM WHERE AND OR NOT LIKE IN IS NULL JOIN LEFT ON GROUP BY ORDER HAVING LIMIT DISTINCT AS COUNT SUM MIN MAX AVG ASC DESC WITH OVER PARTITION".split(
    " ",
  ),
  ...new Set(tables.flatMap((t) => [t.name, ...t.columns.map(([name]) => name)])),
];

function commonPrefix(words: string[]) {
  let prefix = words[0] ?? "";
  for (const word of words) {
    while (!word.toLowerCase().startsWith(prefix.toLowerCase())) prefix = prefix.slice(0, -1);
  }
  return prefix;
}

/** Works out what Tab should do: the new input, plus the choices if there are several. */
export function complete(input: string, mode: Mode): { value: string; options: string[] } {
  let head = "";
  let word = input;
  let candidates = COMMANDS;

  if (mode === "sql") {
    if (/^(exit|help|clear|reset|tables)$/i.test(input)) return { value: input, options: [] };
    word = input.match(/\w*$/)![0];
    head = input.slice(0, input.length - word.length);
    candidates = head ? SQL_WORDS : [...SQL_WORDS, "tables", "help", "clear", "reset", "exit"];
    // Leave text inside quotes alone.
    if ((head.match(/'/g)?.length ?? 0) % 2) return { value: input, options: [] };
  } else if (/^open\s+/i.test(input)) {
    head = "open ";
    word = input.replace(/^open\s+/i, "");
    candidates = projects.map((p) => p.slug);
  }

  if (!word && mode === "sql") return { value: input, options: [] };
  const options = candidates.filter((c) => c.toLowerCase().startsWith(word.toLowerCase()));
  if (!options.length) return { value: input, options: [] };
  if (options.length === 1) {
    const needsMore = options[0] === "open" || mode === "sql";
    return { value: head + options[0] + (needsMore ? " " : ""), options: [] };
  }
  const prefix = commonPrefix(options);
  return { value: head + (prefix.length > word.length ? prefix : word), options };
}
