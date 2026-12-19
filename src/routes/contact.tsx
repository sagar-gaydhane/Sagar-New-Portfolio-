import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Clock,
  Download,
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { experience, languages, profile } from "@/data/profile";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Sagar Gaydhane — Android Developer" },
      {
        name: "description",
        content:
          "Get in touch with Sagar Gaydhane — Android Developer working on Automotive IVI at Quest Global, based in Nagpur, India.",
      },
      { property: "og:title", content: "Contact Sagar Gaydhane" },
      {
        property: "og:description",
        content:
          "Email, call, or connect on GitHub & LinkedIn with Sagar Gaydhane — Android & Automotive IVI engineer.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const currentRole = experience[0];

  const items = [
    {
      icon: Mail,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
    },
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  const socials = [
    {
      icon: GitHubIcon,
      label: "GitHub",
      handle: "@sagar-gaydhane",
      description: "Code repositories & Android projects",
      href: profile.github,
    },
    {
      icon: LinkedInIcon,
      label: "LinkedIn",
      handle: "Sagar Gaydhane",
      description: "Professional profile & work history",
      href: profile.linkedin,
    },
  ];

  return (
    <div className="overflow-x-clip">
      {/* HEADER */}
      <section className="relative border-b border-border/60 grid-lines">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/75 to-background" />
        <div className="relative mx-auto max-w-7xl px-5 py-12 sm:py-16 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Contact</p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Let's build{" "}
                <span className="text-gradient">something great</span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Software Engineer – Automotive IVI at Quest Global. Happy to
                connect on Android, AAOS, Vehicle APIs, and mobile product
                engineering.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 font-medium text-primary">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  {profile.tagline}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-surface/70 px-3.5 py-1.5 text-muted-foreground">
                  <Clock className="size-3.5 text-primary" />
                  Usually replies within 24h
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}?subject=Connecting%20via%20Portfolio`}
                className="glow inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
              >
                <Mail className="size-4" /> Email directly
              </a>
              <Link
                to="/resume"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-strong"
              >
                <Download className="size-4 text-primary" /> Resume
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN 2-COLUMN SECTION */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Details, Socials, Current Role */}
          <aside className="space-y-6 lg:col-span-5">
            {/* Direct Details */}
            <div className="surface-card p-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                Direct channels
              </p>
              <div className="mt-4 space-y-3">
                {items.map((i) => {
                  const Icon = i.icon;
                  const inner = (
                    <>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                        <Icon className="size-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          {i.label}
                        </p>
                        <p className="truncate text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                          {i.value}
                        </p>
                      </div>
                      {i.href && (
                        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                      )}
                    </>
                  );

                  return i.href ? (
                    <a
                      key={i.label}
                      href={i.href}
                      className="group flex items-center gap-3.5 rounded-xl border border-border/60 bg-background/50 p-3.5 transition-colors hover:border-primary/40 hover:bg-surface-strong"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div
                      key={i.label}
                      className="flex items-center gap-3.5 rounded-xl border border-border/60 bg-background/50 p-3.5"
                    >
                      {inner}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Social Profiles */}
            <div className="surface-card p-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                Online profiles
              </p>
              <div className="mt-4 space-y-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-background/50 p-3.5 transition-colors hover:border-primary/40 hover:bg-surface-strong"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                        <s.icon className="size-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          {s.label}
                        </p>
                        <p className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                          {s.handle}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {s.description}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                  </a>
                ))}
              </div>
            </div>

            {/* Current Role & Languages */}
            {currentRole && (
              <div className="surface-card p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                    <Briefcase className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
                      Current role
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-foreground">
                      {currentRole.role}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {currentRole.company} · {currentRole.period}
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-border/50 pt-4">
                  <p className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    <Globe className="size-3.5 text-primary" /> Languages
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {languages.map((l) => (
                      <span
                        key={l.name}
                        className="rounded-md border border-border/60 bg-background/60 px-2.5 py-1 text-xs text-muted-foreground"
                      >
                        <span className="font-medium text-foreground">
                          {l.name}
                        </span>{" "}
                        ({l.level.split(" ")[0]})
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </aside>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* CLOSING RESUME BANNER */}
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-surface p-8 sm:p-12">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent/15 blur-[90px]" />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="eyebrow">Resume &amp; work</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Prefer the resume first?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Grab the full PDF, explore shipped Android projects, or reach
                out directly via email.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/resume"
                className="glow inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
              >
                <Download className="size-4" /> Build / Download resume
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-strong"
              >
                View projects <ArrowRight className="size-4 text-primary" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
