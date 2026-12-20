import { ArrowUpRight } from "lucide-react";
import { projects, statusText, usable, type Project } from "@/content";
import { DemoLogin } from "./DemoLogin";
import { ExternalLink, Section, Tags } from "./ui";

function Status({ project }: { project: Project }) {
  const dot = project.state === "in progress" ? "border-2 border-highlight" : project.state === "live" ? "bg-accent" : "bg-muted";
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-[0.8125rem] text-muted">
      <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
      {statusText(project).replace(/^./, (c) => c.toUpperCase())}
    </span>
  );
}

/** Stands in for a screenshot: the project's own tools and methods, set large. */
function TextCover({ project }: { project: Project }) {
  return (
    <div
      aria-hidden="true"
      className="gridded @container flex h-full flex-col justify-between gap-4 bg-surface p-[6%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
    >
      <span className="font-mono text-xs text-muted">~/projects/{project.slug}</span>
      <p className={`heading leading-[0.98] tracking-tight ${project.tech.length > 3 ? "text-[calc(10cqw*var(--heading-scale))]" : "text-[calc(13cqw*var(--heading-scale))]"}`}>
        {project.tech.map((t, i) => (
          <span key={t}>
            {i % 2 ? <span className="text-muted">{t}</span> : t}
            {i < project.tech.length - 1 && <span className="text-accent"> / </span>}
          </span>
        ))}
      </p>
    </div>
  );
}

function Preview({ project, href }: { project: Project; href?: string }) {
  const { image } = project;
  const frame =
    "relative block aspect-[16/10] overflow-hidden rounded-xl border border-border transition-colors duration-300 group-hover:border-muted/60";
  const content = (
    <>
      {image ? (
        <img
          src={`/projects/${image.name}-1440.webp`}
          srcSet={`/projects/${image.name}-800.webp 800w, /projects/${image.name}-1440.webp 1440w`}
          sizes="(min-width: 1024px) 720px, 100vw"
          alt={image.alt}
          width={1440}
          height={900}
          loading="lazy"
          className="h-full w-full object-cover dark:brightness-90 transition-[scale,filter] duration-700 ease-out group-hover:scale-[1.04] group-hover:brightness-100"
        />
      ) : (
        <TextCover project={project} />
      )}
      {href && (
        <span
          aria-hidden="true"
          className="absolute bottom-4 right-4 grid h-12 w-12 -translate-x-4 translate-y-4 place-items-center rounded-full bg-accent text-background opacity-0 transition-[translate,opacity] duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ArrowUpRight size={22} />
        </span>
      )}
    </>
  );
  // For the mouse only: the same link is in the text, so keyboards and screen readers skip this one.
  return href ? (
    <div className={frame}>
      {content}
      <a href={href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" className="absolute inset-0" />
    </div>
  ) : (
    <div className={frame}>{content}</div>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const links = usable(project.links);
  return (
    <article className="reveal group grid gap-7 border-t border-border py-12 first:border-0 first:pt-0 last:pb-0 md:py-16 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16">
      <Preview project={project} href={links[0]?.href} />
      <div className="flex flex-col items-start gap-5">
        <Status project={project} />
        <h3 className="text-project leading-none tracking-[-0.015em]">
          {project.title.split(/(\w+-\w+)/).map((part, i) =>
            i % 2 ? (
              <span key={i} className="whitespace-nowrap">
                {part}
              </span>
            ) : (
              part
            ),
          )}
        </h3>
        <p className="max-w-[56ch] text-lg leading-relaxed text-muted">{project.summary}</p>
        <Tags items={project.tech} label="Built with" />
        {links.length > 0 && (
          <div className="flex flex-wrap gap-x-8 gap-y-2 pt-1">
            {links.map((l) => (
              <ExternalLink key={l.href} href={l.href}>
                {l.label}
                <span className="sr-only"> for {project.title}</span>
              </ExternalLink>
            ))}
          </div>
        )}
        {project.demo && <DemoLogin demo={project.demo} />}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" number="03" title="Projects">
      <div>
        {projects.map((p) => (
          <ProjectRow key={p.slug} project={p} />
        ))}
      </div>
    </Section>
  );
}
