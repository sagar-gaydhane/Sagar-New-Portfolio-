import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Github, Play } from "lucide-react";
import skillpilotsImg from "@/assets/project-skillpilots.jpg";
import wadhuwarImg from "@/assets/project-wadhuwar.jpg";
import autoclickerImg from "@/assets/project-autoclicker.jpg";
import { projects } from "@/data/profile";

const images = {
  skillpilots: skillpilotsImg,
  wadhuwar: wadhuwarImg,
  autoclicker: autoclickerImg,
} as const;

const icons = { play: Play, repo: Github, demo: ArrowUpRight } as const;

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }],
      };
    }
    const { project } = loaderData;
    const title = `${project.name} — ${project.subtitle} | Sagar Gaydhane`;
    return {
      meta: [
        { title },
        { name: "description", content: project.description.slice(0, 155) },
        { property: "og:title", content: title },
        { property: "og:description", content: project.description.slice(0, 155) },
      ],
    };
  },
  component: ProjectDetail,
  notFoundComponent: ProjectNotFound,
});

function ProjectNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center">
      <h1 className="text-3xl font-bold">Project not found</h1>
      <p className="mt-3 text-muted-foreground">
        That project doesn't exist. Browse the full list instead.
      </p>
      <Link to="/projects" className="mt-6 inline-flex text-sm font-medium text-primary hover:underline">
        All projects
      </Link>
    </div>
  );
}

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  const shots = images[project.image];

  return (
    <div>
      <div className="border-b border-border/70 grid-lines">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4" /> All projects
          </Link>
          <p className="eyebrow mt-8">{project.platform}</p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">{project.name}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{project.subtitle}</p>
          <div className="mt-6 flex flex-wrap gap-3 font-mono text-xs text-muted-foreground">
            <span className="rounded-full border border-border bg-surface px-3 py-1">
              {project.year}
            </span>
            <span className="rounded-full border border-border bg-surface px-3 py-1">
              {project.role}
            </span>
            <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-primary">
              {project.highlight}
            </span>
          </div>

          {project.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.map((l) => {
                const Icon = icons[l.kind];
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glow inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                  >
                    <Icon className="size-4" /> {l.label}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <figure className="surface-card overflow-hidden p-3">
          <img
            src={shots}
            alt={`${project.name} app screens`}
            loading="lazy"
            width={1200}
            height={912}
            className="w-full rounded-lg"
          />
          <figcaption className="px-3 py-3 text-xs text-muted-foreground">
            {project.name} — representative app screens
          </figcaption>
        </figure>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-8 md:grid-cols-[1.6fr_1fr]">
        <div>
          <h2 className="text-2xl font-bold">Overview</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{project.overview}</p>

          <h2 className="mt-12 text-2xl font-bold">What I built</h2>
          <ul className="mt-5 space-y-3">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <aside className="space-y-8">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Tech stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-border bg-surface-strong px-3 py-1 font-mono text-[11px] text-muted-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Impact
            </h2>
            <dl className="mt-4 grid grid-cols-2 gap-4">
              {project.impact.map((m) => (
                <div key={m.label} className="surface-card p-4">
                  <dt className="font-display text-2xl font-bold text-primary">{m.value}</dt>
                  <dd className="mt-1 text-xs text-muted-foreground">{m.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="surface-card flex flex-col items-start gap-5 p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-bold">Want the deeper walkthrough?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Happy to talk through architecture decisions, trade-offs and code.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-primary/40 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
}
