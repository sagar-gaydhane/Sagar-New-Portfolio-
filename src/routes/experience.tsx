import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site";
import { experience } from "@/data/profile";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience — Sagar Gaydhane, Android Developer" },
      {
        name: "description",
        content:
          "3+ years as an Android Developer at Cluematrix Technology: Kotlin, MVVM + Clean Architecture, AI features, real-time chat and payments.",
      },
      { property: "og:title", content: "Experience — Sagar Gaydhane" },
      {
        property: "og:description",
        content:
          "Professional Android development experience with measurable impact on performance, retention and delivery speed.",
      },
    ],
  }),
  component: Experience,
});

function Experience() {
  return (
    <div>
      <PageHeader
        eyebrow="Professional experience"
        title="Three years of shipping"
        intro="Delivering production Android apps in an Agile team — architecture, AI features, real-time systems, payments and performance."
      />

      <section className="mx-auto max-w-4xl px-5 py-16">
        {experience.map((e) => (
          <article key={e.company} className="surface-card p-7 md:p-9">
            <p className="font-mono text-xs text-accent">{e.period}</p>
            <h2 className="mt-2 text-2xl font-bold">{e.role}</h2>
            <p className="text-muted-foreground">
              {e.company} · {e.location}
            </p>
            <ul className="mt-7 space-y-4">
              {e.points.map((p) => (
                <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  {p}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </div>
  );
}
