import { projects, statusText, usable, type Project } from "@/content";
import { ExternalLink, Section, Tags } from "./ui";

export function Status({ project }: { project: Project }) {
  const dot =
    project.state === "in progress" ? "border border-accent" : project.state === "live" ? "bg-accent" : "bg-muted";
  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted">
      <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
      {statusText(project).replace(/^./, (c) => c.toUpperCase())}
    </span>
  );
}

function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  const links = usable(project.links);
  return (
    <article
      className={`flex flex-col gap-4 rounded-xl border border-border bg-surface p-6 ${featured ? "md:col-span-2 md:p-9" : ""}`}
    >
      <Status project={project} />
      <h3 className={`font-semibold ${featured ? "text-2xl md:text-3xl" : "text-xl"}`}>{project.title}</h3>
      <p className={`max-w-[68ch] leading-relaxed text-muted ${featured ? "md:text-lg" : ""}`}>{project.summary}</p>
      <Tags items={project.tech} label="Built with" />
      {links.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-x-6 gap-y-1 pt-1">
          {links.map((l) => (
            <ExternalLink key={l.href} href={l.href}>
              {l.label}
              <span className="sr-only"> for {project.title}</span>
            </ExternalLink>
          ))}
        </div>
      )}
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} featured={i === 0} />
        ))}
      </div>
    </Section>
  );
}
