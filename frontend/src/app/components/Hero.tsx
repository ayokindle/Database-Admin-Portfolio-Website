import { person } from "@/content";
import { runInPlayground } from "../terminal/bus";
import { primaryButton, secondaryButton } from "./ui";

const TRY = ["whoami", "ls projects", "sql"];

export function Hero() {
  return (
    <section aria-labelledby="headline" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-28">
      <p className="font-mono text-sm text-accent">{person.tagline}</p>
      <h1
        id="headline"
        className="mt-5 max-w-[18ch] text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-7xl"
      >
        {person.headline}
      </h1>
      <p className="mt-7 max-w-[58ch] text-lg leading-relaxed text-muted">{person.intro}</p>
      <p className="mt-4 font-medium">
        {person.availability}. Based in {person.location}.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <a href="#projects" className={primaryButton}>
          View projects
        </a>
        <a href={person.cv.href} download className={secondaryButton}>
          {person.cv.label}
        </a>
      </div>
      <div className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-2 text-muted">
        <span>Or explore by typing. Try</span>
        {TRY.map((command) => (
          <a
            key={command}
            href="#playground"
            onClick={() => runInPlayground(command)}
            className="rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <span className="text-accent" aria-hidden="true">
              ${" "}
            </span>
            {command}
          </a>
        ))}
      </div>
    </section>
  );
}
