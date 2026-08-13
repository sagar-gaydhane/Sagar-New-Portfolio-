import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download, Smartphone, Sparkles, Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import resumeAsset from "@/assets/resume.pdf.asset.json";
import { profile, stats, projects, skillGroups } from "@/data/profile";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sagar Gaydhane — Android Developer (Kotlin, MVVM)" },
      {
        name: "description",
        content:
          "Android Developer with 3+ years building production Kotlin apps: MVVM + Clean Architecture, Jetpack, Firebase, AI features and real-time systems.",
      },
      { property: "og:title", content: "Sagar Gaydhane — Android Developer" },
      {
        property: "og:description",
        content:
          "Production Android apps in Kotlin with MVVM + Clean Architecture, Jetpack, Firebase, AI features and real-time systems.",
      },
    ],
  }),
  component: Index,
});

const pillars = [
  {
    icon: Smartphone,
    title: "Production-grade Android",
    text: "5+ shipped apps in Kotlin & Java with 99%+ crash-free sessions across 20K+ monthly active users.",
  },
  {
    icon: Sparkles,
    title: "AI-powered features",
    text: "AI interview modules, resume builders and conversational AI wired into real mobile products.",
  },
  {
    icon: Zap,
    title: "Performance obsessed",
    text: "Profiler-driven leak and ANR fixes, 30% faster lists, 25% faster cold starts.",
  },
];

function Index() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border/70 pt-20">
        <img
          src={heroBg}
          alt=""
          width={1920}
          height={1080}
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover opacity-30 [mask-image:linear-gradient(to_bottom,white,transparent)]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
        
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 py-20 text-center md:py-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            Available for new opportunities
          </div>
          
          <h1 className="mt-8 max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
            Building Android apps that <br className="hidden md:block" /><span className="text-gradient">ship and scale.</span>
          </h1>
          
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            I'm {profile.name}, an {profile.role} specializing in Kotlin,
            MVVM + Clean Architecture, and Jetpack. I build high-performance mobile products with AI features and real-time systems.
          </p>
          
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/projects"
              className="glow inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-primary/40"
            >
              View projects <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-8 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-strong"
            >
              Get in touch
            </Link>
          </div>
          
          {/* Mock Dashboard UI Preview */}
          <div className="mt-20 w-full max-w-5xl overflow-hidden rounded-t-2xl border border-border/80 border-b-0 bg-surface/40 shadow-2xl shadow-black/40 backdrop-blur-md md:rounded-t-3xl">
            <div className="flex items-center gap-2 border-b border-border/50 bg-background/50 px-4 py-3">
              <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
              <div className="h-3 w-3 rounded-full bg-yellow-500/80"></div>
              <div className="h-3 w-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="flex h-[300px] flex-col items-center justify-center p-6 text-center text-muted-foreground [mask-image:linear-gradient(to_bottom,white,transparent)] md:h-[350px] md:p-10">
              <dl className="grid w-full grid-cols-2 gap-6 md:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col items-center justify-center rounded-2xl border border-border/50 bg-background/40 p-6 shadow-sm transition-transform hover:-translate-y-1">
                    <dt className="font-display text-4xl font-bold text-primary md:text-5xl">
                      {s.value}
                    </dt>
                    <dd className="mt-2 text-sm font-medium text-muted-foreground">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="eyebrow">What I bring</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">Engineering strengths</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3 md:grid-rows-2">
          {pillars.map((p, i) => (
            <article 
              key={p.title} 
              className={`surface-card flex flex-col justify-center p-8 md:p-10 ${
                i === 0 ? "md:col-span-2 md:row-span-2" : "md:col-span-1 md:row-span-1"
              }`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <p.icon className={i === 0 ? "size-7" : "size-6"} />
              </div>
              <h3 className={`mt-6 font-bold ${i === 0 ? "text-2xl" : "text-xl"}`}>{p.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border/70 bg-surface/60">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">Featured projects</h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              All projects <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {projects.map((p) => (
              <Link
                key={p.slug}
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="surface-card group flex flex-col p-8"
              >
                <div>
                  <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary">{p.highlight}</span>
                </div>
                <h3 className="mt-5 text-2xl font-bold">{p.name}</h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">{p.subtitle}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {p.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="rounded-md bg-surface-strong px-2 py-1 text-[11px] font-medium text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-background py-2.5 text-sm font-semibold text-foreground transition-all group-hover:border-primary/50 group-hover:bg-primary/5 group-hover:text-primary">
                  View case study <ArrowRight className="size-4" />
                </div>
              </Link>
            ))}

          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="eyebrow">Toolbox</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">Core stack</h2>
        <div className="mt-10 flex flex-wrap gap-2">
          {skillGroups
            .slice(0, 6)
            .flatMap((g) => g.items)
            .map((item) => (
              <span
                key={item}
                className="rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs text-muted-foreground"
              >
                {item}
              </span>
            ))}
        </div>
        <Link
          to="/about"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          Full skill breakdown <ArrowRight className="size-4" />
        </Link>
      </section>
    </div>
  );
}
