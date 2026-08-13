import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import resumeAsset from "@/assets/resume.pdf.asset.json";
import { profile } from "@/data/profile";

export const resumeUrl = resumeAsset.url;
export const resumeFileName = "Sagar-Gaydhane-Android-Developer.pdf";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50 mx-4 mb-4 md:mx-auto md:max-w-5xl rounded-full border border-border/60 bg-background/75 backdrop-blur-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
      <div className="flex items-center justify-between px-6 py-3">
        <Link to="/" className="font-display text-lg font-bold tracking-tight">
          Sagar<span className="text-primary">.</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface-strong hover:text-foreground"
              activeProps={{ className: "bg-surface text-foreground" }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={resumeUrl}
            download={resumeFileName}
            className="ml-3 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/50 hover:bg-surface-strong"
          >
            <Download className="size-4" /> Resume
          </a>
          <Link
            to="/contact"
            className="ml-2 rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-primary/40"
          >
            Hire me
          </Link>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="rounded-full border border-border bg-surface p-2.5 text-foreground transition-colors hover:bg-surface-strong md:hidden"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-border/70 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-5 py-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                className="py-2 text-sm text-muted-foreground"
                activeProps={{ className: "text-primary" }}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={resumeUrl}
              download={resumeFileName}
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 py-2 text-sm font-medium text-primary"
            >
              <Download className="size-4" /> Download resume
            </a>
          </div>

        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name} — {profile.role}
        </p>
        <div className="flex gap-5">
          <a className="transition-colors hover:text-primary" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className="transition-colors hover:text-primary" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
            {profile.phone}
          </a>
        </div>
      </div>
    </footer>
  );
}

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="border-b border-border/70 grid-lines">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-bold md:text-5xl">{title}</h1>
        {intro && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}
