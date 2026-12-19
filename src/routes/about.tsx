import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site";
import { profile, skillGroups, education, softSkills, languages } from "@/data/profile";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Sagar Gaydhane — Kotlin & Android Skills" },
      {
        name: "description",
        content:
          "Background, technical skill breakdown (Android, Kotlin, Automotive IVI), education and languages of Sagar Gaydhane at Quest Global.",
      },
      { property: "og:title", content: "About Sagar Gaydhane — Android Developer" },
      {
        property: "og:description",
        content:
          "Kotlin, Android Automotive (IVI), MVVM, Jetpack, Firebase, AI integrations — a full breakdown of my skill set and education.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div>
      <PageHeader eyebrow="About me" title="Android engineer, product minded" intro={profile.summary} />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-2xl font-bold md:text-3xl">Technical skills</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g) => (
            <article key={g.title} className="surface-card p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                {g.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <li
                    key={i}
                    className="rounded-md border border-border bg-surface-strong px-2.5 py-1 text-xs text-muted-foreground"
                  >
                    {i}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border/70 bg-surface/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Education</h2>
            <div className="mt-6 space-y-5">
              {education.map((e) => (
                <article key={e.degree} className="surface-card p-5">
                  <p className="font-mono text-xs text-accent">{e.period}</p>
                  <h3 className="mt-2 font-semibold">{e.degree}</h3>
                  <p className="text-sm text-muted-foreground">{e.school}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{e.note}</p>
                </article>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Soft skills & languages</h2>
            <ul className="mt-6 space-y-2">
              {softSkills.map((s) => (
                <li key={s} className="flex gap-3 text-sm text-muted-foreground">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-8 space-y-3">
              {languages.map((l) => (
                <div
                  key={l.name}
                  className="flex items-center justify-between border-b border-border/70 pb-2 text-sm"
                >
                  <span className="font-medium">{l.name}</span>
                  <span className="text-muted-foreground">{l.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
