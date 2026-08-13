import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import skillpilotsImg from "@/assets/project-skillpilots.jpg";
import wadhuwarImg from "@/assets/project-wadhuwar.jpg";
import autoclickerImg from "@/assets/project-autoclicker.jpg";
import { PageHeader } from "@/components/site";
import { projects } from "@/data/profile";

const images = {
  skillpilots: skillpilotsImg,
  wadhuwar: wadhuwarImg,
  autoclicker: autoclickerImg,
} as const;

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects — Sagar Gaydhane, Android Developer" },
      {
        name: "description",
        content:
          "Android projects by Sagar Gaydhane: SkillPilots placement portal, WadhuWar matrimony app (10K+ downloads) and MT Auto Clicker (4.7★).",
      },
      { property: "og:title", content: "Android Projects — Sagar Gaydhane" },
      {
        property: "og:description",
        content:
          "SkillPilots, WadhuWar and MT Auto Clicker — shipped Android apps with real users and measurable impact.",
      },
    ],
  }),
  component: Projects,
});

function Projects() {
  return (
    <div>
      <PageHeader
        eyebrow="Key projects"
        title="Apps shipped to real users"
        intro="Three products I owned end-to-end — from architecture and feature planning to Play Store release and post-launch performance work."
      />

      <section className="mx-auto max-w-6xl space-y-6 px-5 py-16">
        {projects.map((p, i) => (
          <article key={p.slug} className="surface-card group overflow-hidden md:flex transition-all hover:shadow-2xl hover:shadow-black/20">
            <Link
              to="/projects/$slug"
              params={{ slug: p.slug }}
              className={`block shrink-0 md:w-5/12 border-b border-border/50 md:border-b-0 ${i % 2 !== 0 ? "md:border-l md:order-last" : "md:border-r"}`}
              aria-label={`${p.name} case study`}
            >
              <div className="relative h-56 w-full overflow-hidden md:h-full">
                <img
                  src={images[p.image]}
                  alt={`${p.name} app screens`}
                  loading="lazy"
                  width={1200}
                  height={912}
                  className="absolute inset-0 size-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Link>
            <div className="flex flex-1 flex-col justify-center p-8 md:p-12">
              <div className="flex flex-col items-start gap-3">
                <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary">
                  {p.highlight}
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">{p.name}</h2>
                <p className="text-sm font-medium text-muted-foreground">{p.subtitle}</p>
              </div>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
                {p.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {p.stack.slice(0, 6).map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-surface-strong px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-10">
                <Link
                  to="/projects/$slug"
                  params={{ slug: p.slug }}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-2.5 text-sm font-semibold text-foreground transition-all hover:border-primary/50 hover:bg-surface-strong"
                >
                  View case study <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

    </div>
  );
}
