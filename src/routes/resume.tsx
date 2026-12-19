import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Check,
  Download,
  FileText,
  Loader2,
  Printer,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";
import {
  downloadResumeDoc,
  downloadResumePdf,
  type ResumeExportData,
} from "@/lib/resume-export";
import {
  education,
  experience,
  languages,
  profile,
  projects,
  skillGroups,
  softSkills,
} from "@/data/profile";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Sagar Gaydhane, Android Developer" },
      {
        name: "description",
        content:
          "Live ATS-friendly resume generator for Sagar Gaydhane — Android & Automotive IVI Developer. Customize sections and export a clean vector PDF.",
      },
      { property: "og:title", content: "Resume — Sagar Gaydhane" },
      {
        property: "og:description",
        content:
          "Dynamically generated, ATS-ready resume for Sagar Gaydhane with one-click PDF export.",
      },
    ],
  }),
  component: ResumePage,
});

const defaultSubtitle = `${profile.role} | ${profile.tagline}`;
const defaultPortfolioUrl = "https://sagar-gaydhane.vercel.app";

function ResumeSectionHeading({ title }: { title: string }) {
  return (
    <h2 className="mt-3 mb-1.5 border-b border-[#222222] pb-0.5 text-[10.5pt] font-bold uppercase tracking-[0.04em] text-[#111111]">
      {title}
    </h2>
  );
}

function ResumePage() {
  const [subtitle, setSubtitle] = useState(defaultSubtitle);
  const [summary, setSummary] = useState(profile.summary);
  const [portfolioUrl, setPortfolioUrl] = useState(defaultPortfolioUrl);
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>(() =>
    experience.map((e) => e.company),
  );
  const [selectedProjects, setSelectedProjects] = useState<string[]>(() =>
    projects.map((p) => p.slug),
  );
  const [includeSoftSkills, setIncludeSoftSkills] = useState(true);
  const [includeSkillGroups, setIncludeSkillGroups] = useState<string[]>(() =>
    skillGroups.map((g) => g.title),
  );
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.origin) {
      setPortfolioUrl(window.location.origin);
    }
  }, []);

  const toggleItem = (
    list: string[],
    value: string,
    setter: (next: string[]) => void,
  ) => {
    setter(
      list.includes(value) ? list.filter((i) => i !== value) : [...list, value],
    );
  };

  const resetAll = () => {
    setSubtitle(defaultSubtitle);
    setSummary(profile.summary);
    setSelectedCompanies(experience.map((e) => e.company));
    setSelectedProjects(projects.map((p) => p.slug));
    setIncludeSkillGroups(skillGroups.map((g) => g.title));
    setIncludeSoftSkills(true);
  };

  const handlePrintPdf = () => {
    const previousTitle = document.title;
    document.title = "Sagar-Gaydhane-Android-Developer-Resume";
    window.print();
    window.setTimeout(() => {
      document.title = previousTitle;
    }, 500);
  };

  const visibleExperience = experience.filter((e) =>
    selectedCompanies.includes(e.company),
  );
  const visibleProjects = projects.filter((p) =>
    selectedProjects.includes(p.slug),
  );
  const visibleSkills = skillGroups.filter((g) =>
    includeSkillGroups.includes(g.title),
  );

  const buildExportData = (): ResumeExportData => ({
    name: profile.name,
    subtitle,
    location: profile.location,
    phone: profile.phone,
    email: profile.email,
    linkedin: profile.linkedin,
    github: profile.github,
    portfolioUrl,
    summary,
    skills: visibleSkills.map((g) => ({ title: g.title, items: g.items })),
    experience: visibleExperience.map((e) => ({
      role: e.role,
      company: e.company,
      period: e.period,
      location: e.location,
      points: e.points,
    })),
    projects: visibleProjects.map((p) => ({
      name: p.name,
      subtitle: p.subtitle,
      stack: p.stack,
      description: p.description,
      playUrl: p.links.find((l) => l.kind === "play")?.href,
    })),
    education: education.map((edu) => ({
      degree: edu.degree,
      school: edu.school,
      period: edu.period,
      note: edu.note,
    })),
    softSkills,
    languages,
    includeSoftSkills,
  });

  const handleDownloadPdf = async () => {
    setDownloadingPdf(true);
    try {
      await downloadResumePdf(buildExportData());
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handleDownloadDoc = () => {
    downloadResumeDoc(buildExportData());
  };

  return (
    <div className="overflow-x-clip">
      {/* Screen Header & Controls (hidden when printing) */}
      <section className="relative border-b border-border/60 grid-lines print:hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/75 to-background" />
        <div className="relative mx-auto max-w-7xl px-5 py-10 sm:py-12 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Dynamic Resume Builder</p>
              <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Live ATS <span className="text-gradient">Resume Generator</span>
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Always synced with your latest portfolio data. Customize the
                headline, summary, or sections below and click{" "}
                <span className="font-medium text-foreground">
                  Download PDF
                </span>{" "}
                or{" "}
                <span className="font-medium text-foreground">Word (.doc)</span>{" "}
                for an instant ATS-ready file with clickable links.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={downloadingPdf}
                className="glow inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90 disabled:opacity-70"
              >
                {downloadingPdf ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> Generating…
                  </>
                ) : (
                  <>
                    <Download className="size-4" /> Download PDF
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownloadDoc}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-strong"
              >
                <FileText className="size-4 text-primary" /> Word (.doc)
              </button>
              <button
                type="button"
                onClick={handlePrintPdf}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-strong"
              >
                <Printer className="size-4 text-muted-foreground" /> Print
              </button>
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                <RotateCcw className="size-4" /> Reset
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Workspace */}
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-12 print:m-0 print:max-w-none print:p-0">
        <div className="grid items-start gap-8 lg:grid-cols-12 print:block">
          {/* Left Controls Panel (hidden when printing) */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4 print:hidden">
            <div className="surface-card p-5 sm:p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                <SlidersHorizontal className="size-4 text-primary" />
                <span>Customize Resume</span>
              </div>

              {/* Editable Headline */}
              <div className="mt-5">
                <label
                  htmlFor="resume-subtitle"
                  className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                >
                  Headline / Role Line
                </label>
                <input
                  id="resume-subtitle"
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-border bg-background/70 px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-primary/60"
                />
              </div>

              {/* Editable Summary */}
              <div className="mt-4">
                <label
                  htmlFor="resume-summary"
                  className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                >
                  Professional Summary
                </label>
                <textarea
                  id="resume-summary"
                  rows={5}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-border bg-background/70 px-3 py-2 text-xs leading-relaxed text-foreground outline-none transition-colors focus:border-primary/60"
                />
              </div>

              {/* Experience Toggles */}
              <div className="mt-5 border-t border-border/50 pt-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Experience Entries
                </p>
                <div className="mt-2.5 space-y-2">
                  {experience.map((e) => {
                    const active = selectedCompanies.includes(e.company);
                    return (
                      <button
                        key={e.company}
                        type="button"
                        onClick={() =>
                          toggleItem(
                            selectedCompanies,
                            e.company,
                            setSelectedCompanies,
                          )
                        }
                        className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                          active
                            ? "border-primary/40 bg-primary/10 text-foreground"
                            : "border-border/60 bg-background/40 text-muted-foreground"
                        }`}
                      >
                        <span className="truncate font-medium">
                          {e.company}
                        </span>
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            active
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border"
                          }`}
                        >
                          {active && <Check className="size-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Project Toggles */}
              <div className="mt-5 border-t border-border/50 pt-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Projects Included
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {projects.map((p) => {
                    const active = selectedProjects.includes(p.slug);
                    return (
                      <button
                        key={p.slug}
                        type="button"
                        onClick={() =>
                          toggleItem(
                            selectedProjects,
                            p.slug,
                            setSelectedProjects,
                          )
                        }
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                          active
                            ? "border-primary/40 bg-primary/10 text-primary"
                            : "border-border/60 bg-background/40 text-muted-foreground"
                        }`}
                      >
                        {p.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Skill Group Toggles */}
              <div className="mt-5 border-t border-border/50 pt-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Skill Categories
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {skillGroups.map((g) => {
                    const active = includeSkillGroups.includes(g.title);
                    return (
                      <button
                        key={g.title}
                        type="button"
                        onClick={() =>
                          toggleItem(
                            includeSkillGroups,
                            g.title,
                            setIncludeSkillGroups,
                          )
                        }
                        className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                          active
                            ? "border-primary/35 bg-primary/10 text-primary"
                            : "border-border/60 bg-background/40 text-muted-foreground"
                        }`}
                      >
                        {g.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Soft Skills Toggle */}
              <div className="mt-5 border-t border-border/50 pt-4">
                <button
                  type="button"
                  onClick={() => setIncludeSoftSkills((v) => !v)}
                  className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                    includeSoftSkills
                      ? "border-primary/40 bg-primary/10 text-foreground"
                      : "border-border/60 bg-background/40 text-muted-foreground"
                  }`}
                >
                  <span>Soft Skills &amp; Languages</span>
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded border ${
                      includeSoftSkills
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border"
                    }`}
                  >
                    {includeSoftSkills && <Check className="size-3" />}
                  </span>
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-surface/60 p-4 text-xs leading-relaxed text-muted-foreground">
              <div className="flex items-center gap-2 font-medium text-foreground">
                <FileText className="size-4 text-primary" />
                <span>PDF Export Tip</span>
              </div>
              <p className="mt-1.5">
                In the print dialog, choose{" "}
                <strong className="text-foreground">Save as PDF</strong>, paper{" "}
                <strong className="text-foreground">A4</strong>, margins{" "}
                <strong className="text-foreground">Default</strong> (or{" "}
                <strong className="text-foreground">None</strong>), and disable{" "}
                <strong className="text-foreground">Headers &amp; footers</strong>{" "}
                for a spotless single-page resume.
              </p>
            </div>
          </aside>

          {/* Right Live A4 Resume Sheet */}
          <div className="overflow-x-auto pb-4 lg:col-span-8 print:overflow-visible print:p-0">
            <article
              id="resume-sheet"
              className="mx-auto w-full min-w-[680px] max-w-[210mm] rounded-md bg-white px-[12mm] py-[11mm] text-[#111111] shadow-[0_25px_70px_-20px_rgba(0,0,0,0.75)] ring-1 ring-black/10 print:min-w-0 print:max-w-none print:rounded-none print:p-0 print:shadow-none print:ring-0"
              style={{
                fontFamily:
                  "'Calibri', 'DM Sans', 'Segoe UI', Arial, sans-serif",
                fontSize: "9.2pt",
                lineHeight: 1.32,
              }}
            >
              {/* Centered Header */}
              <header className="text-center">
                <h1 className="text-[20pt] font-bold leading-tight tracking-tight text-[#111111]">
                  {profile.name}
                </h1>
                {subtitle && (
                  <p className="mt-0.5 text-[10.5pt] font-normal text-[#444444]">
                    {subtitle}
                  </p>
                )}
                <p className="mt-1 text-[8.8pt] text-[#333333]">
                  <span>{profile.location}</span>
                  <span className="mx-1.5 text-[#777777]">|</span>
                  <a
                    href={`tel:${profile.phone.replace(/\s/g, "")}`}
                    className="text-[#333333] no-underline hover:underline"
                  >
                    {profile.phone}
                  </a>
                  <span className="mx-1.5 text-[#777777]">|</span>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-[#1155cc] underline"
                  >
                    {profile.email}
                  </a>
                  <span className="mx-1.5 text-[#777777]">|</span>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#1155cc] underline"
                  >
                    LinkedIn
                  </a>
                  <span className="mx-1.5 text-[#777777]">|</span>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#1155cc] underline"
                  >
                    GitHub
                  </a>
                  <span className="mx-1.5 text-[#777777]">|</span>
                  <a
                    href={portfolioUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#1155cc] underline"
                  >
                    Portfolio
                  </a>
                </p>
              </header>

              {/* Professional Summary */}
              {summary.trim() && (
                <section>
                  <ResumeSectionHeading title="Professional Summary" />
                  <p className="text-justify text-[9.1pt] leading-[1.35] text-[#222222]">
                    {summary}
                  </p>
                </section>
              )}

              {/* Technical Skills */}
              {visibleSkills.length > 0 && (
                <section>
                  <ResumeSectionHeading title="Technical Skills" />
                  <div className="space-y-[2.5px] text-[9pt] leading-[1.32] text-[#222222]">
                    {visibleSkills.map((group) => (
                      <p key={group.title}>
                        <strong className="font-bold text-[#111111]">
                          {group.title}:
                        </strong>{" "}
                        {group.items.join(", ")}
                      </p>
                    ))}
                  </div>
                </section>
              )}

              {/* Professional Experience */}
              {visibleExperience.length > 0 && (
                <section>
                  <ResumeSectionHeading title="Professional Experience" />
                  <div className="space-y-2.5">
                    {visibleExperience.map((exp) => (
                      <div key={exp.company}>
                        <div className="flex items-baseline justify-between gap-4">
                          <p className="text-[9.6pt] font-bold text-[#111111]">
                            {exp.role} — {exp.company}
                          </p>
                          <p className="shrink-0 text-[9pt] text-[#333333]">
                            {exp.period}
                          </p>
                        </div>
                        {exp.location && (
                          <p className="text-[8.8pt] italic text-[#444444]">
                            {exp.location}
                          </p>
                        )}
                        <ul className="mt-1 list-disc space-y-[2px] pl-4 text-[9pt] leading-[1.32] text-[#222222]">
                          {exp.points.map((pt) => (
                            <li key={pt} className="pl-0.5">
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Key Projects */}
              {visibleProjects.length > 0 && (
                <section>
                  <ResumeSectionHeading title="Key Projects" />
                  <div className="space-y-2">
                    {visibleProjects.map((proj) => {
                      const playLink = proj.links.find(
                        (l) => l.kind === "play",
                      );
                      return (
                        <div key={proj.slug}>
                          <p className="text-[9.3pt] leading-[1.3] text-[#111111]">
                            <strong className="font-bold">
                              {proj.name} — {proj.subtitle}
                            </strong>
                            {playLink && (
                              <>
                                {" "}
                                <a
                                  href={playLink.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-[8.4pt] font-medium text-[#1155cc] underline"
                                >
                                  [Play Store]
                                </a>
                              </>
                            )}{" "}
                            <span className="italic text-[#444444]">
                              — {proj.stack.join(" | ")}
                            </span>
                          </p>
                          <ul className="mt-0.5 list-disc pl-4 text-[9pt] leading-[1.3] text-[#222222]">
                            <li className="pl-0.5">{proj.description}</li>
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Education */}
              <section>
                <ResumeSectionHeading title="Education" />
                <div className="space-y-1.5">
                  {education.map((edu) => (
                    <div key={edu.degree}>
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="text-[9.3pt] font-bold text-[#111111]">
                          {edu.degree}
                        </p>
                        <p className="shrink-0 text-[9pt] text-[#333333]">
                          {edu.period}
                        </p>
                      </div>
                      <p className="text-[8.8pt] italic text-[#444444]">
                        {edu.school}
                        {edu.note ? ` — ${edu.note}` : ""}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Soft Skills & Languages */}
              {includeSoftSkills && (
                <section>
                  <ResumeSectionHeading title="Soft Skills & Languages" />
                  <div className="space-y-[2.5px] text-[9pt] leading-[1.32] text-[#222222]">
                    <p>
                      <strong className="font-bold text-[#111111]">
                        Soft Skills:
                      </strong>{" "}
                      {softSkills.join(", ")}
                    </p>
                    <p>
                      <strong className="font-bold text-[#111111]">
                        Languages:
                      </strong>{" "}
                      {languages
                        .map((l) => `${l.name} (${l.level})`)
                        .join(", ")}
                    </p>
                  </div>
                </section>
              )}
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
