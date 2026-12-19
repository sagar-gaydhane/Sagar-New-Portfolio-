import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import skillpilotsImg from "@/assets/project-skillpilots.jpg";
import wadhuwarImg from "@/assets/project-wadhuwar.jpg";
import autoclickerImg from "@/assets/project-autoclicker.jpg";
import { profile, projects, stats, type Project } from "@/data/profile";

const images = {
  skillpilots: skillpilotsImg,
  wadhuwar: wadhuwarImg,
  autoclicker: autoclickerImg,
} as const;

type FilterKey = "all" | "live" | "kotlin" | "ai";

const filters: { id: FilterKey; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "live", label: "Live on Play Store" },
  { id: "kotlin", label: "Kotlin" },
  { id: "ai", label: "AI Features" },
];

function matchesFilter(project: Project, filter: FilterKey) {
  if (filter === "all") return true;
  if (filter === "live") {
    return project.links.some((l) => l.kind === "play");
  }
  if (filter === "kotlin") {
    return project.stack.some((s) => s.toLowerCase() === "kotlin");
  }
  if (filter === "ai") {
    return project.stack.some((s) => s.toLowerCase() === "ai");
  }
  return true;
}

const additionalHighlights = [
  {
    icon: Sparkles,
    title: "Real-time & Payment Flows",
    description:
      "WebSocket chat under 300ms latency for 500+ concurrent users and secure payment gateways handling 1,000+ transactions.",
    tags: ["WebSockets", "Socket.IO", "Payment Gateways"],
  },
  {
    icon: Layers,
    title: "Cross-Platform Delivery",
    description:
      "Hands-on production experience building React Native apps alongside native Android clients in Kotlin and Java.",
    tags: ["React Native", "REST APIs", "Firebase"],
  },
  {
    icon: ShieldCheck,
    title: "Play Store & Stability",
    description:
      "End-to-end release ownership with staged rollouts, ProGuard/R8, Crashlytics monitoring, and Android Profiler audits.",
    tags: ["Crashlytics", "ProGuard/R8", "CI/CD"],
  },
];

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
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const filteredProjects = projects.filter((p) =>
    matchesFilter(p, activeFilter),
  );

  return (
    <div className="overflow-x-clip">
      {/* HEADER WITH METRICS & FILTER PILLS */}
      <section className="relative border-b border-border/60 grid-lines">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/75 to-background" />
        <div className="relative mx-auto max-w-7xl px-5 py-12 sm:py-16 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Key projects</p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Apps shipped to{" "}
                <span className="text-gradient">real users</span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Production products owned end-to-end — from clean architecture
                and AI modules to Google Play rollouts and post-launch
                performance tuning.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="glow inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
              >
                Build something together <ArrowUpRight className="size-4" />
              </Link>
              <Link
                to="/resume"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-strong"
              >
                <Download className="size-4 text-primary" /> Resume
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

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              const count = projects.filter((p) =>
                matchesFilter(p, filter.id),
              ).length;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                    isActive
                      ? "border-primary/50 bg-primary/10 text-primary shadow-[0_0_20px_-6px_oklch(0.82_0.19_140/0.5)]"
                      : "border-border/70 bg-surface/60 text-muted-foreground hover:border-primary/30 hover:text-foreground"
                  }`}
                >
                  <span>{filter.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      isActive
                        ? "bg-primary/20 text-primary"
                        : "bg-surface-strong text-muted-foreground"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* CASE STUDY CARDS */}
      <section className="mx-auto max-w-7xl space-y-8 px-5 py-16 lg:px-8 lg:py-20">
        {filteredProjects.map((p, i) => {
          const playLink = p.links.find((l) => l.kind === "play");
          const indexLabel = String(i + 1).padStart(2, "0");

          return (
            <article
              key={p.slug}
              className="surface-card group overflow-hidden lg:flex"
            >
              {/* Visual Preview */}
              <Link
                to="/projects/$slug"
                params={{ slug: p.slug }}
                aria-label={`${p.name} case study`}
                className={`relative block shrink-0 border-b border-border/50 bg-background lg:w-5/12 lg:border-b-0 ${
                  i % 2 !== 0
                    ? "lg:order-last lg:border-l"
                    : "lg:border-r"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[380px]">
                  <img
                    src={images[p.image]}
                    alt={`${p.name} app screens`}
                    loading="lazy"
                    width={1200}
                    height={912}
                    className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-background/15 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-full border border-primary/40 bg-background/85 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary backdrop-blur-md">
                      {p.highlight}
                    </span>
                    <span className="rounded-full border border-border/60 bg-background/80 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-foreground/80 backdrop-blur-md">
                      {indexLabel}
                    </span>
                  </div>

                  <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-background/80 px-3 py-1 font-mono text-[10px] text-muted-foreground backdrop-blur-md">
                      <Smartphone className="size-3 text-primary" />
                      {p.platform}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-background/80 px-3 py-1 font-mono text-[10px] text-muted-foreground backdrop-blur-md">
                      <Calendar className="size-3 text-primary" />
                      {p.year}
                    </span>
                  </div>
                </div>
              </Link>

              {/* Details */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                    {p.role}
                  </p>
                  <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                    {p.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">
                    {p.subtitle}
                  </p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {p.description}
                  </p>

                  {/* Impact Grid */}
                  <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                    {p.impact.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-border/60 bg-background/55 px-3.5 py-2.5"
                      >
                        <p className="font-display text-lg font-bold text-primary">
                          {metric.value}
                        </p>
                        <p className="text-[11px] leading-snug text-muted-foreground">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Key Highlights */}
                  <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                    {p.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Stack */}
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md bg-surface-strong px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-border/50 pt-5">
                  <Link
                    to="/projects/$slug"
                    params={{ slug: p.slug }}
                    className="glow inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary/90"
                  >
                    View case study <ArrowRight className="size-4" />
                  </Link>
                  {playLink && (
                    <a
                      href={playLink.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-strong"
                    >
                      <ExternalLink className="size-4 text-primary" />
                      {playLink.label}
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* ADDITIONAL ENGINEERING HIGHLIGHTS */}
      <section className="border-y border-border/60 bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow">Beyond the case studies</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                More production capabilities
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              View services <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {additionalHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="surface-card flex flex-col justify-between p-6 sm:p-7"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border/50 pt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-surface-strong px-2 py-1 text-[11px] font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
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
              <p className="eyebrow">Have an idea?</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Want to build the next app on this list?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Currently {profile.tagline} and based in {profile.location}.
                Happy to connect on Android, Automotive IVI, and mobile product
                engineering.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="glow inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
              >
                Start a conversation <ArrowUpRight className="size-4" />
              </Link>
              <Link
                to="/experience"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-strong"
              >
                View experience <ArrowRight className="size-4 text-primary" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
