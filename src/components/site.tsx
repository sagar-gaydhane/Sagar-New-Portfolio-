import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  Download,
  FileText,
  Loader2,
  Menu,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { profile } from "@/data/profile";
import {
  downloadResumeDoc,
  downloadResumePdf,
  getDefaultResumeData,
} from "@/lib/resume-export";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/contact", label: "Contact" },
] as const;

function ResumeActionMenu() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handlePdf = async () => {
    setDownloading(true);
    try {
      await downloadResumePdf(getDefaultResumeData());
    } finally {
      setDownloading(false);
      setMenuOpen(false);
    }
  };

  const handleDoc = () => {
    downloadResumeDoc(getDefaultResumeData());
    setMenuOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setMenuOpen((v) => !v)}
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-surface/90 px-4 py-2 text-sm font-medium whitespace-nowrap text-foreground transition-all hover:border-primary/40 hover:bg-surface-strong"
      >
        {downloading ? (
          <Loader2 className="size-4 animate-spin text-primary" />
        ) : (
          <Download className="size-4 text-primary" />
        )}
        <span>Resume</span>
        <ChevronDown
          className={`size-3.5 text-muted-foreground transition-transform ${menuOpen ? "rotate-180" : ""}`}
        />
      </button>

      {menuOpen && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-border/80 bg-background/95 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.55)] backdrop-blur-2xl"
        >
          <button
            type="button"
            role="menuitem"
            onClick={handlePdf}
            disabled={downloading}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-primary/10 hover:text-primary disabled:opacity-60"
          >
            <Download className="size-4 text-primary" />
            <div>
              <p className="leading-none">Download PDF</p>
              <p className="mt-1 text-[11px] font-normal text-muted-foreground">
                ATS-ready vector PDF
              </p>
            </div>
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={handleDoc}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-primary/10 hover:text-primary"
          >
            <FileText className="size-4 text-primary" />
            <div>
              <p className="leading-none">Download Word (.doc)</p>
              <p className="mt-1 text-[11px] font-normal text-muted-foreground">
                Editable document
              </p>
            </div>
          </button>
          <div className="my-1 border-t border-border/60" />
          <Link
            to="/resume"
            role="menuitem"
            onClick={() => setMenuOpen(false)}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-surface-strong hover:text-primary"
          >
            <SlidersHorizontal className="size-4 text-muted-foreground" />
            <div>
              <p className="leading-none">View &amp; Customize</p>
              <p className="mt-1 text-[11px] font-normal text-muted-foreground">
                Live resume builder
              </p>
            </div>
          </Link>
        </div>
      )}
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [mobileDownloading, setMobileDownloading] = useState(false);

  const handleMobilePdf = async () => {
    setMobileDownloading(true);
    try {
      await downloadResumePdf(getDefaultResumeData());
    } finally {
      setMobileDownloading(false);
      setOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background/60 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
        {/* Left: Brand wordmark */}
        <Link
          to="/"
          className="shrink-0 font-display text-xl font-bold tracking-tight whitespace-nowrap"
        >
          Sagar<span className="text-primary">.</span>
        </Link>

        {/* Center: Floating pill navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-border/60 bg-background/80 p-1.5 shadow-[0_8px_30px_rgb(0,0,0,0.25)] backdrop-blur-2xl lg:flex"
        >
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="rounded-full border px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-all"
              inactiveProps={{
                className:
                  "border-transparent text-muted-foreground hover:bg-surface-strong/70 hover:text-foreground",
              }}
              activeProps={{
                className:
                  "border-primary/50 bg-primary/10 text-primary shadow-[0_0_20px_-6px_oklch(0.82_0.19_140/0.5)]",
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right: Standalone action pills */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <ResumeActionMenu />
          <Link
            to="/contact"
            className="group inline-flex items-center gap-1.5 rounded-full border border-primary/50 bg-background/80 px-4 py-2 text-sm font-medium whitespace-nowrap text-foreground shadow-[0_0_20px_-8px_oklch(0.82_0.19_140/0.45)] transition-all hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_24px_-4px_oklch(0.82_0.19_140/0.55)]"
          >
            Hire me <ArrowUpRight className="size-4 text-primary transition-colors group-hover:text-primary-foreground" />
          </Link>
        </div>

        {/* Mobile/Tablet menu button */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="rounded-full border border-border/70 bg-surface/90 p-2.5 text-foreground transition-colors hover:bg-surface-strong lg:hidden"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {/* Mobile/Tablet dropdown panel */}
      {open && (
        <nav
          aria-label="Mobile"
          className="mx-5 mb-4 rounded-2xl border border-border/70 bg-background/95 p-4 shadow-[0_12px_40px_rgb(0,0,0,0.4)] backdrop-blur-2xl lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                className="rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors"
                inactiveProps={{
                  className:
                    "border-transparent text-muted-foreground hover:bg-surface-strong hover:text-foreground",
                }}
                activeProps={{
                  className: "border-primary/40 bg-primary/10 text-primary",
                }}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-border/60 pt-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleMobilePdf}
                  disabled={mobileDownloading}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold whitespace-nowrap text-primary-foreground disabled:opacity-70"
                >
                  {mobileDownloading ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Download className="size-4" />
                  )}
                  PDF
                </button>
                <button
                  type="button"
                  onClick={() => {
                    downloadResumeDoc(getDefaultResumeData());
                    setOpen(false);
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border/70 bg-surface px-4 py-2 text-sm font-medium whitespace-nowrap text-foreground"
                >
                  <FileText className="size-4 text-primary" /> Word
                </button>
              </div>
              <div className="flex gap-2">
                <Link
                  to="/resume"
                  onClick={() => setOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-border/70 bg-surface px-4 py-2 text-sm font-medium whitespace-nowrap text-foreground"
                >
                  <SlidersHorizontal className="size-4 text-primary" /> Customize
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-primary/50 bg-primary/10 px-4 py-2 text-sm font-medium whitespace-nowrap text-primary"
                >
                  Hire me <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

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

export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border/60 bg-background/60 print:hidden">
      <div className="mx-auto max-w-7xl px-5 pt-12 pb-8 lg:px-8">
        {/* Top Row */}
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <Link
              to="/"
              className="font-display text-2xl font-bold tracking-tight text-foreground"
            >
              Sagar<span className="text-primary">.</span>
            </Link>
            <p className="mt-2 font-mono text-xs text-muted-foreground sm:text-sm">
              {profile.name} —{" "}
              <span className="font-medium text-primary">
                Android &amp; Automotive IVI Developer
              </span>
            </p>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground/80">
              <span>{profile.location}</span>
              <span aria-hidden="true">•</span>
              <a
                className="transition-colors hover:text-primary"
                href={`mailto:${profile.email}`}
              >
                {profile.email}
              </a>
              <span aria-hidden="true">•</span>
              <a
                className="transition-colors hover:text-primary"
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
              >
                {profile.phone}
              </a>
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-surface/90 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
            >
              <GitHubIcon className="size-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-surface/90 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
            >
              <LinkedInIcon className="size-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border/70 bg-surface/90 px-4 font-mono text-xs font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
            >
              <span>Top</span>
              <ArrowUp className="size-3.5 text-primary" />
            </button>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border/50 pt-6 font-mono text-xs text-muted-foreground/75 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>Portfolio &amp; Curriculum Vitae</p>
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
