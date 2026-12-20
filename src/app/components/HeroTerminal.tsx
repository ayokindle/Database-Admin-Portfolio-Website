import type { CSSProperties, ReactNode } from "react";
import { experience, person, projects } from "@/content";
import { runInPlayground } from "../terminal/bus";
import { keycap, WindowBar } from "./ui";

const after = (seconds: number, chars?: number) =>
  ({ "--delay": `${seconds}s`, ...(chars && { "--chars": chars }) }) as CSSProperties;

function Typed({ children, at }: { children: string; at: number }) {
  return (
    <p className="appear" style={after(at - 0.3)}>
      <span className="text-accent">$ </span>
      <span className="typed" style={after(at, children.length)}>
        {children}
      </span>
    </p>
  );
}

function Line({ children, at }: { children: ReactNode; at: number }) {
  return (
    <p className="appear" style={after(at)}>
      {children}
    </p>
  );
}

const study = experience.find((e) => e.kind === "education");

/** Types itself out with CSS alone, so the text is in the HTML from the start. */
export function HeroTerminal() {
  return (
    <div
      data-theme="dark"
      className="overflow-hidden rounded-xl border border-border bg-surface text-foreground shadow-[0_2rem_5rem_-1.5rem_rgb(5_8_20/0.6)]"
    >
      <WindowBar />
      <div className="space-y-1.5 p-5 font-mono text-sm leading-relaxed sm:p-6">
        <Typed at={0.9}>whoami</Typed>
        <Line at={1.6}>{person.name}</Line>
        {study && (
          <Line at={1.75}>
            <span className="text-muted">
              {study.title}, {study.organisation}
            </span>
          </Line>
        )}
        <Line at={1.9}>
          <span className="text-muted">{person.tagline.replace(/^\/\/\s*/, "")}</span>
        </Line>
        <div className="h-2" />
        <Typed at={2.6}>ls projects</Typed>
        <Line at={3.65}>
          <span className="flex flex-wrap gap-x-5 text-muted">
            {projects.map((p) => (
              <span key={p.slug}>{p.slug}</span>
            ))}
          </span>
        </Line>
        <div className="h-2" />
        <Line at={4.1}>
          <span className="text-accent">$ </span>
          <a href="#playground" className="draw text-foreground">
            try the playground <span aria-hidden="true">↓</span>
          </a>
          <span aria-hidden="true" className="caret ml-2 inline-block h-[1.1em] w-[0.55em] bg-accent align-text-bottom" />
        </Line>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-border px-5 py-3.5 font-mono text-[0.8125rem] sm:px-6">
        <span className="mr-1 text-muted">Run one:</span>
        {["whoami", "ls projects", "sql"].map((command) => (
          <a
            key={command}
            href="#playground"
            onClick={() => runInPlayground(command)}
            className={keycap}
          >
            {command}
          </a>
        ))}
      </div>
    </div>
  );
}
