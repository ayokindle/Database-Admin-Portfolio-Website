import type { ReactNode } from "react";
import { contact, person, projects, skillGroups, statusText, usable, type Project } from "@/content";
import { ExternalLink } from "../components/ui";
import type { QueryResponse, ResultSet } from "./database";
import { tables } from "./schema";

type Run = (command: string) => void;

/** A command shown in the output that can also be clicked. */
export function Cmd({ children, run }: { children: string; run: Run }) {
  return (
    <button
      type="button"
      onClick={() => run(children)}
      className="py-0.5 text-left text-highlight underline decoration-highlight/40 underline-offset-4 hover:decoration-highlight"
    >
      {children}
    </button>
  );
}

function Rows({ rows }: { rows: [key: string, left: ReactNode, right: ReactNode][] }) {
  return (
    <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-[max-content_1fr]">
      {rows.map(([key, left, right]) => (
        <div key={key} className="contents">
          <dt>{left}</dt>
          <dd className="mb-2 text-muted sm:mb-0 sm:py-0.5">{right}</dd>
        </div>
      ))}
    </dl>
  );
}

const HELP: [string, string][] = [
  ["whoami", "Who I am, in short"],
  ["ls projects", "List my projects"],
  [`open ${projects[0].slug}`, "Show one project and its links"],
  ["skills", "What I work with"],
  ["cv", "Download my CV"],
  ["contact", "How to reach me"],
  ["sql", "Query my work with real SQL"],
  ["clear", "Clear the screen"],
];

export function Help({ run }: { run: Run }) {
  return <Rows rows={HELP.map(([c, text]) => [c, <Cmd key={c} run={run}>{c}</Cmd>, text])} />;
}

function ProjectCard({ project }: { project: Project }) {
  const links = usable(project.links);
  return (
    <div className="max-w-[72ch] space-y-2 border-l-2 border-highlight pl-4">
      <p className="font-semibold">{project.title}</p>
      <p className="text-muted">{statusText(project)}</p>
      <p>{project.summary}</p>
      <p className="text-muted">{project.tech.join(" · ")}</p>
      {project.demo && (
        <p>
          Demo login: <span className="select-all">{project.demo.email}</span> /{" "}
          <span className="select-all">{project.demo.password}</span>
        </p>
      )}
      {links.length > 0 && (
        <p className="flex flex-wrap gap-x-6">
          {links.map((l) => (
            <ExternalLink key={l.href} href={l.href}>
              {l.label}
            </ExternalLink>
          ))}
        </p>
      )}
    </div>
  );
}

function findProject(query: string) {
  const q = query.toLowerCase();
  return (
    projects.find((p) => p.slug === q) ??
    projects[Number(q) - 1] ??
    projects.find((p) => p.slug.startsWith(q) || p.title.toLowerCase().includes(q))
  );
}

function ProjectList({ run }: { run: Run }) {
  return (
    <Rows
      rows={projects.map((p) => [
        p.slug,
        <Cmd key={p.slug} run={run}>{`open ${p.slug}`}</Cmd>,
        `${p.title} (${statusText(p)})`,
      ])}
    />
  );
}

function downloadCv() {
  const a = document.createElement("a");
  a.href = person.cv.href;
  a.download = "";
  a.click();
}

/** Runs a normal terminal command. `sql` and `clear` are handled by the terminal itself. */
export function runCommand(input: string, run: Run): ReactNode {
  const [name, ...rest] = input.trim().split(/\s+/);
  const arg = rest.join(" ");

  switch (name.toLowerCase()) {
    case "help":
      return <Help run={run} />;
    case "whoami":
      return (
        <div className="max-w-[72ch] space-y-2">
          <p>{person.intro}</p>
          <p className="text-muted">
            {person.availability}. Based in {person.location}.
          </p>
        </div>
      );
    case "ls":
      if (!arg || /^projects\/?$/i.test(arg)) return <ProjectList run={run} />;
      return (
        <p>
          There's nothing called "{arg}" here. Try <Cmd run={run}>ls projects</Cmd>
        </p>
      );
    case "open": {
      const project = arg ? findProject(arg) : undefined;
      if (project) return <ProjectCard project={project} />;
      return (
        <div className="space-y-2">
          <p>{arg ? `I don't have a project called "${arg}". Pick one of these:` : "Which project? Pick one of these:"}</p>
          <ProjectList run={run} />
        </div>
      );
    }
    case "skills":
      return (
        <Rows
          rows={skillGroups.map((g) => [
            g.name,
            g.learning ? `${g.name} (learning)` : g.name,
            g.skills.join(", "),
          ])}
        />
      );
    case "cv":
      downloadCv();
      return (
        <p>
          Downloading my CV. If nothing happens,{" "}
          <a href={person.cv.href} download className="text-highlight underline underline-offset-4">
            download it here
          </a>
          .
        </p>
      );
    case "contact":
      return (
        <div>
          <p>
            <a href={`mailto:${contact.email}`} className="text-highlight underline underline-offset-4">
              {contact.email}
            </a>
          </p>
          <p className="flex flex-wrap gap-x-6">
            {usable(contact.links).map((l) => (
              <ExternalLink key={l.href} href={l.href}>
                {l.label}
              </ExternalLink>
            ))}
          </p>
        </div>
      );
    case "select":
    case "with":
      return (
        <p>
          That looks like SQL. Type <Cmd run={run}>sql</Cmd> first, then run your query.
        </p>
      );
    default:
      return (
        <p>
          I don't know the command "{name}". Type <Cmd run={run}>help</Cmd> to see what works.
        </p>
      );
  }
}

export function TableList() {
  return (
    <Rows rows={tables.map((t) => [t.name, t.name, t.columns.map(([name]) => name).join(", ")])} />
  );
}

export function SqlHelp({ run }: { run: Run }) {
  return (
    <div className="space-y-3">
      <p>Type a query and press Enter, or tap an example below. These tables are ready to use:</p>
      <TableList />
      <Rows
        rows={[
          ["tables", <Cmd key="t" run={run}>tables</Cmd>, "List the tables and their columns"],
          ["reset", <Cmd key="r" run={run}>reset</Cmd>, "Undo any changes you made to the data"],
          ["clear", <Cmd key="c" run={run}>clear</Cmd>, "Clear the screen"],
          ["exit", <Cmd key="e" run={run}>exit</Cmd>, "Go back to the normal terminal"],
        ]}
      />
    </div>
  );
}

function ResultTable({ result }: { result: ResultSet }) {
  if (!result.columns.length) return <p className="text-muted">Done.</p>;
  const count = result.rows.length;
  return (
    <div>
      {count > 0 && (
        <div tabIndex={0} role="group" aria-label="Query results" className="overflow-x-auto">
          <table className="border-collapse text-left">
            <thead>
              <tr>
                {result.columns.map((c, i) => (
                  <th key={i} scope="col" className="border-b border-border py-1.5 pr-6 font-semibold text-highlight">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((value, j) => (
                    <td key={j} className="border-b border-border/60 py-1.5 pr-6 align-top">
                      <div className="w-max max-w-[36ch] break-words">
                        {value === null ? <span className="text-muted">NULL</span> : String(value)}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-2 text-muted">
        {result.truncated ? `Showing the first ${count} rows` : `${count} ${count === 1 ? "row" : "rows"}`}
      </p>
    </div>
  );
}

export function QueryOutput({ response, run }: { response: QueryResponse; run: Run }) {
  return (
    <div className="space-y-4">
      {response.results.map((r, i) => (
        <ResultTable key={i} result={r} />
      ))}
      {response.error && (
        <p>
          That query didn't work: {response.error}. Type <Cmd run={run}>tables</Cmd> to check the table and column names.
        </p>
      )}
      {!response.error && response.results.length === 0 && <p className="text-muted">Nothing to run.</p>}
    </div>
  );
}
