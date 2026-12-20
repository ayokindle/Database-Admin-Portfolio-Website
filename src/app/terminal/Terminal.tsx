import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { keycap, WindowBar } from "../components/ui";
import { person, playground, projects } from "@/content";
import { onPlaygroundRun } from "./bus";
import { Help, QueryOutput, runCommand, SqlHelp, TableList } from "./commands";
import { complete, type Mode } from "./complete";
import { loadDatabase, resetDatabase, runQuery } from "./database";

type Entry = { id: number; mode: Mode; input: string; output: ReactNode };

const PROMPT: Record<Mode, string> = { shell: "$", sql: "sql>" };

const SHELL_CHIPS = ["help", "whoami", "ls projects", `open ${projects[0].slug}`, "skills", "sql", "cv", "contact"];

export function Terminal() {
  const [mode, setMode] = useState<Mode>("shell");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const [options, setOptions] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  const log = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);
  const history = useRef<string[]>([]);
  const historyAt = useRef(0);

  // Always call the latest version, so commands clicked in old output use the current mode.
  const latestRun = useRef<(command: string) => void>(() => {});
  const run = (command: string) => latestRun.current(command);

  function print(command: string, output: ReactNode) {
    const id = nextId.current++;
    setEntries((all) => [...all, { id, mode, input: command, output }]);
    return (updated: ReactNode) =>
      setEntries((all) => all.map((e) => (e.id === id ? { ...e, output: updated } : e)));
  }

  async function wait(update: (output: ReactNode) => void, work: () => Promise<ReactNode>) {
    setBusy(true);
    try {
      update(await work());
      return true;
    } catch (err) {
      update(<p>{err instanceof Error ? err.message : "Something went wrong. Please try again."}</p>);
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function openSql(command: string) {
    const update = print(command, <p className="text-muted">Loading the database…</p>);
    const loaded = await wait(update, async () => {
      await loadDatabase();
      return (
        <div className="space-y-3">
          <p>You're now in a SQL prompt (SQLite), running in your browser.</p>
          <SqlHelp run={run} />
        </div>
      );
    });
    if (loaded) setMode("sql");
  }

  latestRun.current = (raw) => {
    const command = raw.trim();
    if (!command || busy) return;
    if (history.current.at(-1) !== command) history.current.push(command);
    historyAt.current = history.current.length;
    setInput("");
    setOptions([]);

    const word = command.replace(/;$/, "").toLowerCase();
    if (word === "clear") {
      setEntries([]);
      setShowWelcome(false);
      return;
    }
    if (mode === "shell") {
      if (word === "sql") void openSql(command);
      else print(command, runCommand(command, run));
      return;
    }
    switch (word) {
      case "exit":
      case "quit":
      case "\\q":
        print(command, <p className="text-muted">Back to the normal terminal.</p>);
        setMode("shell");
        return;
      case "help":
        print(command, <SqlHelp run={run} />);
        return;
      case "tables":
      case "\\dt":
        print(command, <TableList />);
        return;
      case "sql":
        print(command, <p>You're already in the SQL prompt. Type a query, or tap an example below.</p>);
        return;
      case "reset":
        resetDatabase();
        void wait(print(command, <p className="text-muted">Resetting…</p>), async () => {
          await loadDatabase();
          return <p className="text-muted">The data is back to how it started.</p>;
        });
        return;
      default:
        void wait(print(command, <p className="text-muted">Running…</p>), async () => (
          <QueryOutput response={await runQuery(command)} run={run} />
        ));
    }
  };

  // Commands started from elsewhere on the page always run in the normal terminal.
  const runFromPage = useRef<(command: string) => void>(() => {});
  runFromPage.current = (command) => {
    if (mode === "sql" && command !== "sql") print(command, runCommand(command, run));
    else run(command);
  };
  useEffect(() => onPlaygroundRun((command) => runFromPage.current(command)), []);

  // Bring the start of the newest output into view, without moving the page.
  useEffect(() => {
    const box = log.current;
    const last = box?.lastElementChild as HTMLElement | null;
    if (box && last && entries.length) box.scrollTop = last.offsetTop - 16;
  }, [entries]);

  function recall(step: -1 | 1) {
    const at = Math.min(Math.max(historyAt.current + step, 0), history.current.length);
    historyAt.current = at;
    setInput(history.current[at] ?? "");
    setOptions([]);
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      recall(e.key === "ArrowUp" ? -1 : 1);
    } else if (e.key === "Tab" && !e.shiftKey && input) {
      const result = complete(input, mode);
      const isNew = result.value !== input || result.options.join() !== options.join();
      // With nothing left to complete, Tab moves on as normal, so keyboard users don't get stuck.
      if (!isNew) return;
      e.preventDefault();
      setInput(result.value);
      setOptions(result.options);
    }
  }

  const chips =
    mode === "shell"
      ? SHELL_CHIPS.map((c) => ({ label: c, command: c }))
      : [
          ...playground.queries.map((q) => ({ label: q.label, command: q.sql })),
          { label: "Show the tables", command: "tables" },
          { label: "Exit SQL", command: "exit" },
        ];

  return (
    <div className="terminal overflow-hidden rounded-xl border border-accent/30 bg-surface text-foreground shadow-[0_0_6rem_-1rem_color-mix(in_srgb,var(--color-accent)_22%,transparent)]">
      <WindowBar />
      <div
        ref={log}
        role="log"
        aria-label="Terminal output"
        tabIndex={0}
        className="relative h-[26rem] space-y-6 overflow-y-auto overscroll-contain p-4 font-mono text-sm leading-relaxed -outline-offset-2 sm:p-6"
      >
        {showWelcome && (
          <div className="space-y-4">
            <p>Hi, this is {person.name}'s terminal. Type a command, or tap one to run it:</p>
            <Help run={run} />
          </div>
        )}
        {entries.map((e) => (
          <div key={e.id} className="space-y-2">
            <p className="break-words">
              <span className="text-accent">{PROMPT[e.mode]}</span> {e.input}
            </p>
            <div className="break-words">{e.output}</div>
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(input);
        }}
        className="border-t border-border bg-raised focus-within:border-accent"
      >
        <div className="flex items-center gap-3 px-4 font-mono sm:px-6">
          <span className="text-accent" aria-hidden="true">
            {PROMPT[mode]}
          </span>
                    <input
            aria-label={mode === "sql" ? "SQL query" : "Terminal command"}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setOptions([]);
            }}
            onKeyDown={onKeyDown}
            placeholder={busy ? "Working…" : mode === "sql" ? "Type a query" : "Type a command"}
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
            className="min-w-0 flex-1 bg-transparent py-4 text-base outline-none placeholder:text-muted"
          />
          <button type="submit" className="rounded-md px-2 py-1 font-semibold text-highlight hover:text-foreground">
            Run
          </button>
        </div>
        <p role="status" className={options.length ? "px-4 pb-3 font-mono text-sm text-muted sm:px-6" : "sr-only"}>
          {options.join("  ")}
        </p>
      </form>

      <div
        role="group"
        aria-label={mode === "sql" ? "Example queries" : "Suggested commands"}
        className="flex flex-wrap gap-2 border-t border-border p-4 sm:px-6"
      >
        {chips.map((c) => (
          <button
            key={c.command}
            type="button"
            onClick={() => run(c.command)}
            className={keycap}
          >
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}
