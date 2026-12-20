import type { CSSProperties } from "react";
import { person } from "@/content";
import { HeroTerminal } from "./HeroTerminal";
import { magnetic } from "./magnetic";
import { StatusBar } from "./StatusBar";

/** Words in the headline to colour. */
const COLOURED: Record<string, string> = { cloud: "text-accent", secure: "text-accent-2-text" };

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

const button =
  "inline-flex items-center justify-center rounded-full px-6 py-3.5 sm:px-7 font-medium transition-[translate,background-color,border-color,color] duration-300 ease-out";

export function Hero() {
  return (
    <section aria-labelledby="headline" className="gridded">
      <StatusBar />
      <div className="mx-auto grid max-w-[84rem] gap-14 px-5 pb-20 pt-12 sm:px-8 md:pt-20 lg:min-h-[calc(100svh-7rem)] lg:grid-cols-[1.45fr_1fr] lg:items-center lg:gap-16 lg:py-16">
        <div>
          <h1
            id="headline"
            className="rise text-hero font-bold leading-none tracking-[-0.025em] dark:leading-[1.08] dark:tracking-[-0.05em]"
          >
            {person.headline
              .split(/\b(cloud|secure)\b/)
              .map((part, i) =>
                i % 2 ? (
                  <span key={i} className={COLOURED[part]}>
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
          </h1>
          <p
            className="rise mt-8 max-w-[54ch] text-lg leading-relaxed text-muted md:mt-10"
            style={delay(0.15)}
          >
            {person.intro}
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={delay(0.3)}>
            <a href="#projects" {...magnetic} className={`${button} bg-accent text-background hover:bg-foreground`}>
              View projects
            </a>
            <a
              href={person.cv.href}
              download
              {...magnetic}
              className={`${button} border border-muted/50 hover:border-accent hover:text-accent`}
            >
              {person.cv.label}
            </a>
          </div>
        </div>
        <div className="rise min-w-0" style={delay(0.45)}>
          <HeroTerminal />
        </div>
      </div>
    </section>
  );
}
