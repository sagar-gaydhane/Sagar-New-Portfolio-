import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Download,
  GraduationCap,
  MapPin,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";
import {
  education,
  experience,
  profile,
  projects,
  skillGroups,
  softSkills,
  stats,
} from "@/data/profile";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience — Sagar Gaydhane, Android Developer" },
      {
        name: "description",
        content:
          "3+ years as an Android Developer: currently Software Engineer – Automotive IVI at Quest Global, previously at Cluematrix Technology building Kotlin, AI, and real-time mobile apps.",
      },
      { property: "og:title", content: "Experience — Sagar Gaydhane" },
      {
        property: "og:description",
        content:
          "Automotive IVI at Quest Global and production Android development at Cluematrix Technology.",
      },
    ],
  }),
  component: Experience,
});

const achievementMetaByCompany: Record<
  string,
  { tag: string; metric: string }[]
> = {
  "Quest Global": [
    { tag: "Automotive IVI", metric: "MVVM + Clean" },
    { tag: "Model–View", metric: "Vehicle UI" },
    { tag: "Car APIs", metric: "Modular" },
    { tag: "Bench Setup", metric: "Simulator" },
  ],
  "Cluematrix Technology Pvt. Ltd.": [
    { tag: "Stability", metric: "High crash-free" },
    { tag: "Applied AI", metric: "AI modules" },
    { tag: "Real-time", metric: "Low latency" },
    { tag: "Architecture", metric: "Payments + DI" },
  ],
};

const careerMetrics = [
  { value: "99%+", label: "Crash-free sessions" },
  { value: "20K+", label: "Monthly active users" },
  { value: "<300ms", label: "Real-time latency" },
  { value: "35%", label: "ANR reduction" },
  { value: "30%", label: "Faster list scrolling" },
  { value: "25+", label: "Agile sprints shipped" },
];

function Experience() {
  const coreTech = skillGroups.slice(0, 5).flatMap((g) => g.items.slice(0, 3));

  return (
    <div className="overflow-x-clip">
      {/* HEADER WITH METRICS STRIP */}
      <section className="relative border-b border-border/60 grid-lines">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/75 to-background" />
        <div className="relative mx-auto max-w-7xl px-5 py-12 sm:py-16 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Professional experience</p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Three years of{" "}
                <span className="text-gradient">shipping at scale</span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Delivering production Android apps in an Agile team — owning
                architecture, AI features, real-time systems, payments, and
                Play Store stability.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/resume"
                className="glow inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
              >
                <Download className="size-4" /> Resume
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-strong"
              >
                Get in touch <ArrowUpRight className="size-4 text-primary" />
              </Link>
            </div>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse rounded-xl border border-border/60 bg-surface/65 px-4 py-3.5 backdrop-blur-sm"
              >
                <dt className="mt-0.5 text-xs text-muted-foreground">
                  {s.label}
                </dt>
                <dd className="font-display text-2xl font-bold text-primary">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* TIMELINE & IMPACT SIDEBAR */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Experience Timeline */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">Work history</p>
                <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                  Role & key achievements
                </h2>
              </div>
              <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[11px] text-primary">
                {profile.tagline}
              </span>
            </div>

            <div className="relative mt-8 space-y-6 pl-6 sm:pl-8">
              <div className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-primary/60 via-border to-transparent sm:left-2.5" />

              {experience.map((e) => (
                <article
                  key={e.company}
                  className="surface-card relative p-6 sm:p-8"
                >
                  <span className="absolute top-8 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-primary bg-background shadow-[0_0_12px_oklch(0.82_0.19_140/0.6)] sm:-left-[29px]" />

                  <div className="flex flex-col justify-between gap-4 border-b border-border/60 pb-6 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                        <Briefcase className="size-6" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-extrabold tracking-tight">
                          {e.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-semibold text-primary">
                          {e.company}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="size-3.5 text-primary" />
                            {e.period}
                          </span>
                          {e.location && (
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="size-3.5 text-primary" />
                              {e.location}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`inline-flex self-start rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider ${
                        e.type === "Current role"
                          ? "border-primary/40 bg-primary/10 text-primary"
                          : "border-border bg-background/70 text-muted-foreground"
                      }`}
                    >
                      {e.type}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-1">
                    {e.points.map((point, idx) => {
                      const meta = achievementMetaByCompany[e.company]?.[idx];
                      return (
                        <div
                          key={point}
                          className="rounded-xl border border-border/50 bg-background/45 p-4 transition-colors hover:border-primary/30"
                        >
                          {meta && (
                            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                              <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary">
                                {meta.tag}
                              </span>
                              <span className="font-mono text-[11px] font-semibold text-accent">
                                {meta.metric}
                              </span>
                            </div>
                          )}
                          <p className="text-sm leading-relaxed text-muted-foreground">
                            {point}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right: Impact Summary & Linked Apps */}
          <aside className="space-y-6 lg:col-span-4 lg:pt-[76px]">
            {/* Impact Numbers */}
            <div className="surface-card p-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Sparkles className="size-4" />
                </div>
                <h3 className="text-lg font-bold">Measurable impact</h3>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {careerMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-border/60 bg-background/55 px-3 py-3"
                  >
                    <p className="font-display text-xl font-bold text-primary">
                      {m.value}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipped Apps */}
            <div className="surface-card p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Smartphone className="size-4" />
                  </div>
                  <h3 className="text-lg font-bold">Apps shipped</h3>
                </div>
                <Link
                  to="/projects"
                  className="text-xs font-medium text-primary hover:underline"
                >
                  View all
                </Link>
              </div>

              <div className="mt-4 space-y-2.5">
                {projects.map((p) => (
                  <Link
                    key={p.slug}
                    to="/projects/$slug"
                    params={{ slug: p.slug }}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-background/50 p-3.5 transition-colors hover:border-primary/40 hover:bg-surface-strong"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground group-hover:text-primary">
                        {p.name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {p.highlight} · {p.year}
                      </p>
                    </div>
                    <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Core Tech Used */}
            <div className="surface-card p-6">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
                Tech used in production
              </h3>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {coreTech.map((tech, idx) => (
                  <span
                    key={`${tech}-${idx}`}
                    className="rounded-md border border-border/60 bg-background/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* EDUCATION & COLLABORATION */}
      <section className="border-y border-border/60 bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Education */}
            <div className="lg:col-span-7">
              <p className="eyebrow">Academic background</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">Education</h2>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {education.map((edu) => (
                  <article
                    key={edu.degree}
                    className="surface-card flex flex-col justify-between p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                          <GraduationCap className="size-5" />
                        </div>
                        <span className="font-mono text-[11px] text-accent">
                          {edu.period}
                        </span>
                      </div>
                      <h3 className="mt-5 text-lg font-bold leading-snug">
                        {edu.degree}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {edu.school}
                      </p>
                    </div>
                    <p className="mt-5 inline-flex items-center gap-1.5 border-t border-border/50 pt-4 text-xs font-medium text-primary">
                      <Award className="size-3.5 shrink-0" />
                      {edu.note}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Collaboration / Soft Skills */}
            <div className="lg:col-span-5">
              <p className="eyebrow">Working style</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                How I collaborate
              </h2>

              <div className="surface-card mt-8 p-6">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                    <Users className="size-5" />
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Product-minded engineering in Agile teams
                  </p>
                </div>

                <ul className="mt-5 space-y-3 border-t border-border/50 pt-5 text-sm text-muted-foreground">
                  {softSkills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/about"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  More about me <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CTA BANNER */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-surface p-8 sm:p-12">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent/15 blur-[90px]" />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="eyebrow">Connect</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Let's connect on Android &amp; Automotive IVI.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Currently {profile.tagline} and based in {profile.location}.
                Happy to chat about mobile engineering, AAOS, and product
                architecture.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="glow inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
              >
                Reach out <ArrowUpRight className="size-4" />
              </Link>
              <Link
                to="/resume"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-strong"
              >
                <Download className="size-4 text-primary" /> Resume
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
