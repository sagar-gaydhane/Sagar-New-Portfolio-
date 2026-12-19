import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Compass,
  CreditCard,
  Download,
  Gauge,
  Layers,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
} from "lucide-react";
import { profile, stats } from "@/data/profile";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services — Sagar Gaydhane, Android Developer" },
      {
        name: "description",
        content:
          "Android app development services including native Kotlin architecture, AI integrations, real-time systems, payments, React Native, and performance optimization.",
      },
      { property: "og:title", content: "Services — Sagar Gaydhane" },
      {
        property: "og:description",
        content:
          "End-to-end Android engineering: Kotlin, MVVM + Clean Architecture, AI modules, real-time systems, and Play Store delivery.",
      },
    ],
  }),
  component: Services,
});

const featuredNative = {
  title: "Native Android Development",
  icon: Smartphone,
  highlight: "Core Specialty",
  description:
    "Robust, maintainable Android apps built from the ground up with Kotlin, Java, MVVM + Clean Architecture, and modern Jetpack libraries — owned from planning to Google Play rollout.",
  deliverables: [
    "MVVM + Clean Architecture with Hilt DI",
    "Reactive UI state with Coroutines & Flow",
    "Room DB offline caching & WorkManager sync",
    "Play Store release & staged rollouts",
  ],
  metrics: [
    { value: "5+", label: "Apps shipped" },
    { value: "99%+", label: "Crash-free" },
    { value: "20K+", label: "Monthly users" },
  ],
  tags: ["Kotlin", "Java", "MVVM", "Clean Architecture", "Jetpack", "Hilt"],
};

const compactServices = [
  {
    title: "AI Feature Integration",
    icon: Sparkles,
    highlight: "Applied AI",
    description:
      "Production AI modules woven into real mobile workflows — mock interviews, guided resume generation, recommendations, and conversational flows.",
    deliverables: [
      "AI interview & feedback modules",
      "ATS-friendly AI Resume Builder",
      "Conversational & recommendation UX",
    ],
    stat: { value: "60%", label: "faster resume creation" },
    tags: ["AI Interview", "AI Resume Builder", "Conversational AI"],
  },
  {
    title: "Real-time Systems",
    icon: Activity,
    highlight: "Low Latency",
    description:
      "Live chat, instant notifications, and real-time sync backed by WebSockets, Socket.IO, Firebase Realtime DB, and FCM push pipelines.",
    deliverables: [
      "Bi-directional chat & presence",
      "FCM push notification flows",
      "500+ concurrent user reliability",
    ],
    stat: { value: "<300ms", label: "message latency" },
    tags: ["WebSockets", "Socket.IO", "Firebase Realtime DB", "FCM"],
  },
  {
    title: "Payments, APIs & Maps",
    icon: CreditCard,
    highlight: "Integrations",
    description:
      "Secure backend integrations with Retrofit & JWT auth, payment gateway checkouts, and location-aware features via Google Maps API.",
    deliverables: [
      "REST APIs, Retrofit & JWT auth",
      "End-to-end payment gateway flows",
      "Google Maps & live location tracking",
    ],
    stat: { value: "1,000+", label: "transactions processed" },
    tags: ["Retrofit", "JWT", "Payment Gateways", "Google Maps API"],
  },
  {
    title: "Cross-Platform (React Native)",
    icon: Layers,
    highlight: "iOS & Android",
    description:
      "Production React Native apps delivering a consistent experience across both platforms when speed-to-market and shared code matter most.",
    deliverables: [
      "Shared mobile UI & navigation",
      "REST & Firebase backend wiring",
      "Release builds for Android & iOS",
    ],
    stat: { value: "1", label: "unified codebase" },
    tags: ["React Native", "REST APIs", "Firebase", "Android & iOS"],
  },
];

const optimizationService = {
  title: "App Optimization & Reliability",
  icon: Wrench,
  highlight: "Performance",
  description:
    "Deep-dive Android Profiler audits to eliminate memory leaks, cut ANRs, speed up RecyclerView scrolling, and stabilize legacy codebases with clean architecture and CI/CD pipelines.",
  deliverables: [
    "Memory leak & ANR root-cause debugging",
    "RecyclerView & cold-start tuning",
    "ProGuard/R8 shrinking & secure storage",
    "CI/CD & Firebase App Distribution",
  ],
  metrics: [
    { value: "35%", label: "Fewer ANRs" },
    { value: "30%", label: "Faster lists" },
    { value: "25%", label: "Faster cold start" },
  ],
  tags: ["Android Profiler", "ANR Debugging", "ProGuard/R8", "CI/CD"],
};

const processSteps = [
  {
    step: "01",
    icon: Compass,
    title: "Discovery & Architecture",
    text: "Requirement analysis, edge-case planning, and choosing the right MVVM + Clean Architecture module layout and API contracts.",
  },
  {
    step: "02",
    icon: Smartphone,
    title: "Iterative Build",
    text: "Agile sprints with clean Kotlin code, reactive state management, and testable builds shared via Firebase App Distribution.",
  },
  {
    step: "03",
    icon: Gauge,
    title: "Profiling & Hardening",
    text: "Memory leak sweeps, ANR checks with Android Profiler, offline caching verification, and Crashlytics instrumentation.",
  },
  {
    step: "04",
    icon: Rocket,
    title: "Launch & Scale",
    text: "Play Store submission, staged rollouts, retention analytics tracking, and post-launch performance tuning.",
  },
];

const engagementModels = [
  {
    icon: Briefcase,
    badge: "Automotive & Mobile",
    title: "Advisory & Collaboration",
    description:
      "Currently building Automotive IVI at Quest Global — happy to discuss Android architecture, Vehicle APIs, or mobile product challenges.",
    points: [
      "Kotlin, Java, Jetpack & Hilt DI",
      "Android Automotive OS & Car APIs",
      "Based in Nagpur · Open to connect",
    ],
  },
  {
    icon: Rocket,
    badge: "End-to-end",
    title: "New App / MVP Build",
    description:
      "Take a product concept from feature planning and architecture through backend integration to a live Google Play release.",
    points: [
      "Clean scalable foundation",
      "Auth, payments, chat & AI modules",
      "Analytics & crash monitoring wired",
    ],
  },
  {
    icon: ShieldCheck,
    badge: "Rescue & Upgrade",
    title: "Audit & Modernization",
    description:
      "Stabilize an existing codebase, fix stubborn ANRs or memory leaks, improve scroll speed, or modernize legacy Java screens to Kotlin.",
    points: [
      "Profiler-backed bottleneck report",
      "Gradual MVVM refactoring",
      "Faster cold-starts & smoother UX",
    ],
  },
];

function Services() {
  return (
    <div className="overflow-x-clip">
      {/* HEADER WITH TRUST STRIP */}
      <section className="relative border-b border-border/60 grid-lines">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/75 to-background" />
        <div className="relative mx-auto max-w-7xl px-5 py-12 sm:py-16 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">What I can do for you</p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Specialized{" "}
                <span className="text-gradient">Android services</span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                End-to-end mobile engineering — from clean architecture and
                real-time systems to AI-powered features and Play Store
                performance tuning.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="glow inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
              >
                Start a project <ArrowUpRight className="size-4" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-strong"
              >
                See shipped work <ArrowRight className="size-4" />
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

      {/* BALANCED 3-ROW BENTO GRID */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Capabilities</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              How I can help you build
            </h2>
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            6 core areas · production-tested
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {/* Row 1, Cols 1-2: Featured Native Android */}
          <article className="surface-card flex flex-col justify-between p-7 sm:p-8 lg:col-span-2">
            <div className="grid gap-6 md:grid-cols-5 md:items-start">
              <div className="md:col-span-3">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                    <featuredNative.icon className="size-6" />
                  </div>
                  <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary">
                    {featuredNative.highlight}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {featuredNative.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {featuredNative.description}
                </p>
              </div>

              <div className="rounded-xl border border-border/60 bg-background/50 p-4 md:col-span-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
                  What's included
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
                  {featuredNative.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-border/50 pt-5 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-2">
                {featuredNative.metrics.map((m) => (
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
              <div className="flex flex-wrap gap-1.5">
                {featuredNative.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-surface-strong px-2 py-1 text-[11px] font-medium text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Row 1 Col 3 + Row 2 Cols 1-3: Four Compact Services */}
          {compactServices.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="surface-card flex flex-col justify-between p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </div>
                    <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary">
                      {service.highlight}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs text-muted-foreground sm:text-sm">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-3 border-t border-border/50 pt-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-lg font-bold text-primary">
                      {service.stat.value}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {service.stat.label}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-surface-strong px-2 py-1 text-[11px] font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}

          {/* Row 3, Cols 1-2: Optimization Service */}
          <article className="surface-card flex flex-col justify-between p-7 sm:p-8 lg:col-span-2">
            <div className="grid gap-6 md:grid-cols-5 md:items-start">
              <div className="md:col-span-3">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                    <optimizationService.icon className="size-6" />
                  </div>
                  <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary">
                    {optimizationService.highlight}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-bold tracking-tight">
                  {optimizationService.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {optimizationService.description}
                </p>
              </div>

              <div className="rounded-xl border border-border/60 bg-background/50 p-4 md:col-span-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
                  Audit focus
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
                  {optimizationService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-border/50 pt-5 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-2">
                {optimizationService.metrics.map((m) => (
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
              <div className="flex flex-wrap gap-1.5">
                {optimizationService.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-surface-strong px-2 py-1 text-[11px] font-medium text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Row 3, Col 3: Custom Scope Card */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-primary/35 bg-surface p-7 shadow-lg shadow-black/25">
            <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
            <div className="relative">
              <span className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary">
                Custom Scope
              </span>
              <h3 className="mt-5 text-2xl font-bold tracking-tight">
                Have something specific in mind?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Whether you need a dedicated Kotlin engineer, a background
                Accessibility service, or a quick Play Store rescue — let's map
                out the scope together.
              </p>
            </div>
            <div className="relative mt-6">
              <Link
                to="/contact"
                className="glow inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary/90"
              >
                Discuss your idea <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* DELIVERY PROCESS */}
      <section className="border-y border-border/60 bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">Process</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              How I take apps from idea to Play Store
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.step}
                  className="surface-card flex flex-col p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </div>
                    <span className="font-mono text-lg font-bold text-primary/40">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENGAGEMENT MODELS */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">Collaboration</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Ways to work together
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {engagementModels.map((model) => {
            const Icon = model.icon;
            return (
              <article
                key={model.title}
                className="surface-card flex flex-col justify-between p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </div>
                    <span className="rounded-full border border-border bg-background/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {model.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold">{model.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {model.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-border/50 pt-4 text-sm text-muted-foreground">
                  {model.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {/* CLOSING CTA BANNER */}
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-surface p-8 sm:p-12">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent/15 blur-[90px]" />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="eyebrow">Ready to ship?</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Let's build your next Android release.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {profile.tagline} based in {profile.location}. Share your
                timeline or role details and I'll get back to you quickly.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="glow inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
              >
                Let's talk <ArrowUpRight className="size-4" />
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
