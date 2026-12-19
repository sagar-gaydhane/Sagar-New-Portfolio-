import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  Cpu,
  Download,
  Radio,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import skillpilotsImg from "@/assets/project-skillpilots.jpg";
import wadhuwarImg from "@/assets/project-wadhuwar.jpg";
import autoclickerImg from "@/assets/project-autoclicker.jpg";
import {
  experience,
  profile,
  projects,
  skillGroups,
} from "@/data/profile";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sagar Gaydhane — Android Developer (Kotlin, MVVM)" },
      {
        name: "description",
        content:
          "Android Developer with 3+ years building production Kotlin apps, now working on Automotive IVI at Quest Global: MVVM + Clean Architecture, Vehicle APIs, Jetpack, Firebase, and AI features.",
      },
      { property: "og:title", content: "Sagar Gaydhane — Android & Automotive IVI Developer" },
      {
        property: "og:description",
        content:
          "Production Android apps in Kotlin and Android Automotive IVI at Quest Global — MVVM + Clean Architecture, Vehicle APIs, Jetpack, Firebase, and AI features.",
      },
    ],
  }),
  component: Index,
});

const projectImages = {
  skillpilots: skillpilotsImg,
  wadhuwar: wadhuwarImg,
  autoclicker: autoclickerImg,
} as const;

const pillars = [
  {
    icon: Smartphone,
    title: "Production-grade Android",
    eyebrow: "Architecture & Delivery",
    text: "5+ shipped apps in Kotlin & Java built on MVVM + Clean Architecture, Hilt DI, Coroutines, and Flow — owned from concept to Play Store rollout.",
    metrics: [
      { value: "99%+", label: "Crash-free" },
      { value: "20K+", label: "Monthly users" },
      { value: "40+", label: "Features shipped" },
    ],
    span: "lg:col-span-2",
  },
  {
    icon: Sparkles,
    title: "AI-powered features",
    eyebrow: "Applied AI",
    text: "AI mock interview flows, ATS-friendly resume builders, and conversational AI modules wired directly into production mobile products.",
    metrics: [
      { value: "60%", label: "Faster resumes" },
      { value: "25%", label: "Higher completion" },
    ],
    span: "lg:col-span-1",
  },
  {
    icon: Radio,
    title: "Real-time & payments",
    eyebrow: "Systems",
    text: "Low-latency chat, push notifications, and secure checkout flows powered by WebSockets, Socket.IO, Firebase Realtime DB, and payment gateways.",
    metrics: [
      { value: "<300ms", label: "Latency" },
      { value: "1,000+", label: "Transactions" },
    ],
    span: "lg:col-span-1",
  },
  {
    icon: Zap,
    title: "Performance obsessed",
    eyebrow: "Optimization",
    text: "Profiler-driven memory leak and ANR debugging paired with Room DB offline caching to keep apps fast and reliable even on budget devices.",
    metrics: [
      { value: "35%", label: "Fewer ANRs" },
      { value: "30%", label: "Faster lists" },
      { value: "25%", label: "Faster cold start" },
    ],
    span: "lg:col-span-2",
  },
];

const spotlightHighlights = [
  {
    icon: ShieldCheck,
    label: "Current Role",
    value: "Software Engineer – IVI · Quest Global",
  },
  {
    icon: Cpu,
    label: "Specialties",
    value: "Android Automotive · MVVM · Hilt",
  },
  {
    icon: Code2,
    label: "Live on Play Store",
    value: "WadhuWar & MT Auto Clicker",
  },
];

const architectureCode = [
  { text: "class", kind: "kw" },
  { text: " AndroidEngineer", kind: "type" },
  { text: " {", kind: "plain" },
];

function Index() {
  const latestRole = experience[0];

  return (
    <div className="overflow-x-clip">
      {/* HERO SECTION */}
      <section className="relative border-b border-border/60">
        <img
          src={heroBg}
          alt=""
          width={1920}
          height={1080}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full object-cover opacity-15 [mask-image:linear-gradient(to_bottom,white,transparent)]"
        />
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,white,transparent)]" />
        <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-primary/15 blur-[130px]" />
        <div className="pointer-events-none absolute top-20 right-0 h-80 w-80 rounded-full bg-accent/10 blur-[120px]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />

        <div className="relative mx-auto max-w-7xl px-5 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-surface/80 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-foreground/90 shadow-[inset_0_1px_0_oklch(1_0_0/0.07)] backdrop-blur-md">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                <span>Android &amp; Automotive IVI Engineer</span>
              </div>

              <h1
                className="animate-rise mt-6 text-4xl font-extrabold leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
                style={{ animationDelay: "70ms" }}
              >
                <span className="block text-foreground">Hi, I'm</span>
                <span className="text-gradient block">Sagar Gaydhane</span>
              </h1>

              <p
                className="animate-rise mt-6 max-w-2xl text-lg font-semibold leading-snug text-foreground sm:text-xl"
                style={{ animationDelay: "140ms" }}
              >
                Building scalable Android apps and Automotive IVI solutions
                using Kotlin, Jetpack, MVVM + Clean Architecture, and Vehicle
                APIs.
              </p>

              <p
                className="animate-rise mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base"
                style={{ animationDelay: "200ms" }}
              >
                {profile.summary}
              </p>

              <div
                className="animate-rise mt-8 flex flex-wrap items-center gap-3.5"
                style={{ animationDelay: "260ms" }}
              >
                <Link
                  to="/projects"
                  className="group glow inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-primary/40"
                >
                  View projects{" "}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/resume"
                  className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/80 px-6 py-3 text-sm font-semibold text-foreground shadow-[inset_0_1px_0_oklch(1_0_0/0.06)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:bg-surface-strong"
                >
                  <Download className="size-4 text-primary" /> Resume
                </Link>
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-1.5 rounded-full px-3 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
                >
                  Get in touch
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>

              {/* Compact Trust Chips */}
              <div
                className="animate-rise mt-8 flex flex-wrap items-center gap-2"
                style={{ animationDelay: "320ms" }}
              >
                {["Kotlin", "Android Automotive", "IVI & Car APIs", "MVVM + Clean", "Hilt DI", "AI Modules"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border/70 bg-background/60 px-3 py-1 font-mono text-[11px] text-muted-foreground shadow-[inset_0_1px_0_oklch(1_0_0/0.04)] backdrop-blur-sm transition-colors hover:border-primary/40 hover:text-foreground"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
            </div>

            {/* Right Visual Card */}
            <div
              className="animate-rise relative lg:col-span-5"
              style={{ animationDelay: "180ms" }}
            >
              <div className="pointer-events-none absolute -inset-4 rounded-[28px] bg-gradient-to-br from-primary/20 via-transparent to-accent/15 opacity-70 blur-2xl" />
              <div className="relative rounded-[20px] bg-gradient-to-br from-primary/45 via-border/60 to-accent/35 p-px shadow-[0_30px_80px_-24px_oklch(0_0_0/0.9)]">
                <div className="relative overflow-hidden rounded-[19px] bg-surface/90 backdrop-blur-2xl">
                  <div className="pointer-events-none absolute -top-24 -right-24 h-52 w-52 rounded-full bg-primary/15 blur-3xl" />

                  {/* Mock IDE Title Bar */}
                  <div className="flex items-center justify-between border-b border-border/60 bg-background/80 px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                    </div>
                    <div className="flex items-center gap-1.5 rounded-md border border-border/60 bg-surface/80 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                      <Terminal className="size-3 text-primary" />
                      SagarProfile.kt
                    </div>
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] text-primary">
                      v3.0
                    </span>
                  </div>

                  {/* Kotlin Snippet with Line Numbers */}
                  <div className="border-b border-border/60 bg-background/50 px-4 py-5 font-mono text-xs leading-6 sm:px-5 sm:text-[13px]">
                    <p className="flex gap-4">
                      <span className="w-4 select-none text-right text-muted-foreground/40">1</span>
                      <span>
                        {architectureCode.map((part) => (
                          <span
                            key={part.text}
                            className={
                              part.kind === "kw"
                                ? "text-primary"
                                : part.kind === "type"
                                  ? "text-accent"
                                  : "text-foreground/80"
                            }
                          >
                            {part.text}
                          </span>
                        ))}
                      </span>
                    </p>
                    <p className="flex gap-4">
                      <span className="w-4 select-none text-right text-muted-foreground/40">2</span>
                      <span className="pl-4 text-muted-foreground">
                        <span className="text-primary">val</span> role ={" "}
                        <span className="text-emerald-300">
                          "{profile.role}"
                        </span>
                      </span>
                    </p>
                    <p className="flex gap-4">
                      <span className="w-4 select-none text-right text-muted-foreground/40">3</span>
                      <span className="pl-4 text-muted-foreground">
                        <span className="text-primary">val</span> company ={" "}
                        <span className="text-emerald-300">"Quest Global"</span>
                      </span>
                    </p>
                    <p className="flex gap-4">
                      <span className="w-4 select-none text-right text-muted-foreground/40">4</span>
                      <span className="pl-4 text-muted-foreground">
                        <span className="text-primary">val</span> stack ={" "}
                        <span className="text-foreground/80">listOf(</span>
                        <span className="text-emerald-300">"Kotlin"</span>,{" "}
                        <span className="text-emerald-300">"AAOS"</span>,{" "}
                        <span className="text-emerald-300">"AI"</span>
                        <span className="text-foreground/80">)</span>
                      </span>
                    </p>
                    <p className="flex gap-4">
                      <span className="w-4 select-none text-right text-muted-foreground/40">5</span>
                      <span className="pl-4 text-muted-foreground">
                        <span className="text-primary">val</span> crashFree ={" "}
                        <span className="text-accent">99.0</span>
                      </span>
                    </p>
                    <p className="flex gap-4">
                      <span className="w-4 select-none text-right text-muted-foreground/40">6</span>
                      <span className="pl-4 text-muted-foreground">
                        <span className="text-primary">val</span> focus ={" "}
                        <span className="text-emerald-300">"Automotive IVI"</span>
                      </span>
                    </p>
                    <p className="flex gap-4">
                      <span className="w-4 select-none text-right text-muted-foreground/40">7</span>
                      <span className="text-foreground/80">{"}"}</span>
                    </p>
                  </div>

                  {/* Live Highlights */}
                  <div className="space-y-2.5 p-4">
                    {spotlightHighlights.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/55 px-3.5 py-2.5 transition-colors hover:border-primary/35 hover:bg-background/80"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                            <Icon className="size-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                              {item.label}
                            </p>
                            <p className="truncate text-sm font-medium text-foreground">
                              {item.value}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ENGINEERING STRENGTHS BENTO */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">
              <span className="mr-2 text-muted-foreground/60">01 /</span>What I bring
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Engineering strengths
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            Explore services <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <article
                key={p.title}
                className={`surface-card flex flex-col justify-between p-7 sm:p-8 ${p.span}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      {p.eyebrow}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold sm:text-2xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {p.text}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-border/50 pt-5">
                  {p.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg border border-border/60 bg-background/50 px-3 py-1.5"
                    >
                      <span className="font-display text-sm font-bold text-primary">
                        {m.value}
                      </span>{" "}
                      <span className="text-xs text-muted-foreground">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* FEATURED PROJECTS WITH VISUALS */}
      <section className="border-y border-border/60 bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">
                <span className="mr-2 text-muted-foreground/60">02 /</span>Selected work
              </p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Featured projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              All projects <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <Link
                key={p.slug}
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="surface-card group flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border/60 bg-background">
                  <img
                    src={projectImages[p.image]}
                    alt={`${p.name} app preview`}
                    loading="lazy"
                    width={1200}
                    height={912}
                    className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-background/15 to-transparent" />
                  <span className="absolute top-3 left-3 inline-flex rounded-full border border-primary/40 bg-background/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-primary backdrop-blur-md">
                    {p.highlight}
                  </span>
                  <span className="absolute right-3 bottom-3 rounded-full bg-background/80 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground backdrop-blur-md">
                    {p.year}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-bold">{p.name}</h3>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">
                    {p.subtitle}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>

                  {/* Top Impact Pills */}
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {p.impact.slice(0, 2).map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg border border-border/50 bg-background/50 px-3 py-2"
                      >
                        <p className="font-display text-base font-bold text-primary">
                          {metric.value}
                        </p>
                        <p className="truncate text-[11px] text-muted-foreground">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.slice(0, 4).map((s) => (
                      <span
                        key={s}
                        className="rounded-md bg-surface-strong px-2 py-1 text-[11px] font-medium text-muted-foreground"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-background/80 py-2.5 text-sm font-semibold text-foreground transition-all group-hover:border-primary/50 group-hover:bg-primary/10 group-hover:text-primary">
                    View case study{" "}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE SNAPSHOT + GROUPED STACK */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Experience Snapshot */}
          {latestRole && (
            <div className="lg:col-span-5">
              <p className="eyebrow">
                <span className="mr-2 text-muted-foreground/60">03 /</span>Experience
              </p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Recent impact
              </h2>

              <article className="surface-card mt-8 p-6 sm:p-7">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                    <Briefcase className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold">{latestRole.role}</h3>
                    <p className="text-sm font-medium text-primary">
                      {latestRole.company}
                    </p>
                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {latestRole.period}
                      {latestRole.location ? ` · ${latestRole.location}` : ""}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 border-t border-border/60 pt-5 text-sm leading-relaxed text-muted-foreground">
                  {latestRole.points.slice(0, 4).map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/experience"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Full experience timeline <ArrowRight className="size-4" />
                </Link>
              </article>
            </div>
          )}

          {/* Grouped Core Stack */}
          <div className={latestRole ? "lg:col-span-7" : "lg:col-span-12"}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">
                  <span className="mr-2 text-muted-foreground/60">04 /</span>Toolbox
                </p>
                <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                  Core stack
                </h2>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                Full skill breakdown <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {skillGroups.slice(0, 6).map((group) => (
                <div key={group.title} className="surface-card p-5">
                  <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
                    {group.title}
                  </h3>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-border/60 bg-background/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CTA BANNER */}
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="rounded-[25px] bg-gradient-to-br from-primary/45 via-border/60 to-accent/35 p-px shadow-[0_30px_80px_-28px_oklch(0_0_0/0.85)]">
          <div className="relative overflow-hidden rounded-3xl bg-surface p-8 sm:p-12 lg:p-14">
            <div className="dot-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_80%_80%_at_80%_20%,white,transparent)]" />
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/20 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent/15 blur-[90px]" />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="eyebrow">Let's work together</p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Looking for an Android developer who ships?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Currently working on Automotive IVI at Quest Global and based in{" "}
                  {profile.location}. Always happy to connect on Android, AAOS,
                  and mobile product engineering.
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
                  to="/resume"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-strong"
                >
                  <Download className="size-4 text-primary" /> Build / Download resume
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
