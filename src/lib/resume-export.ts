import {
  education,
  experience,
  languages,
  profile,
  projects,
  skillGroups,
  softSkills,
} from "@/data/profile";

export type ResumeExportData = {
  name: string;
  subtitle: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  portfolioUrl: string;
  summary: string;
  skills: { title: string; items: string[] }[];
  experience: {
    role: string;
    company: string;
    period: string;
    location: string;
    points: string[];
  }[];
  projects: {
    name: string;
    subtitle: string;
    stack: string[];
    description: string;
    playUrl?: string | undefined;
  }[];
  education: {
    degree: string;
    school: string;
    period: string;
    note: string;
  }[];
  softSkills: string[];
  languages: { name: string; level: string }[];
  includeSoftSkills: boolean;
};

const FILE_BASE = "Sagar-Gaydhane-Android-Developer-Resume";

/** Normalize glyphs unsupported by jsPDF standard Helvetica (WinAnsiEncoding). */
function pdfSafe(input: string): string {
  return input
    .replaceAll("★", "-star")
    .replaceAll("–", "-")
    .replaceAll("—", " - ")
    .replaceAll("→", "->")
    .replaceAll("•", "-")
    .replaceAll("\u00A0", " ");
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function safeUrl(input: string): string {
  const trimmed = input.trim();
  if (/^(https?:|mailto:|tel:)/i.test(trimmed)) {
    return escapeHtml(trimmed);
  }
  return "#";
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Generate and download a true vector, ATS-parseable PDF with clickable links. */
export async function downloadResumePdf(data: ResumeExportData): Promise<void> {
  const { jsPDF } = await import("jspdf");

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 12;
  const marginBottom = 11;
  const contentWidth = pageWidth - marginX * 2;
  let y = 12;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - marginBottom) {
      doc.addPage();
      y = 12;
    }
  };

  const sectionHeading = (title: string) => {
    y += 3.2;
    ensureSpace(8);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.8);
    doc.setTextColor(17, 17, 17);
    doc.text(pdfSafe(title.toUpperCase()), marginX, y);
    y += 1.2;
    doc.setDrawColor(40, 40, 40);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 3.8;
  };

  const drawWrapped = (
    text: string,
    x: number,
    maxWidth: number,
    lineHeight: number,
    fontSize: number,
    style: "normal" | "bold" | "italic" = "normal",
    color: [number, number, number] = [34, 34, 34],
  ) => {
    doc.setFont("helvetica", style);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(pdfSafe(text), maxWidth) as string[];
    for (const line of lines) {
      ensureSpace(lineHeight);
      doc.text(line, x, y);
      y += lineHeight;
    }
  };

  const drawLabeledLine = (label: string, value: string, lineHeight = 3.9) => {
    const fontSize = 8.6;
    doc.setFontSize(fontSize);
    const labelText = pdfSafe(`${label}: `);
    doc.setFont("helvetica", "bold");
    const labelWidth = doc.getTextWidth(labelText);
    const valueText = pdfSafe(value);

    const firstLineMax = Math.max(20, contentWidth - labelWidth);
    doc.setFont("helvetica", "normal");
    const firstPass = doc.splitTextToSize(valueText, firstLineMax) as string[];
    const firstLine = firstPass[0] ?? "";
    const remaining = valueText.slice(firstLine.length).trim();

    ensureSpace(lineHeight);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(17, 17, 17);
    doc.text(labelText, marginX, y);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(34, 34, 34);
    doc.text(firstLine, marginX + labelWidth, y);
    y += lineHeight;

    if (remaining) {
      drawWrapped(remaining, marginX, contentWidth, lineHeight, fontSize);
    }
  };

  // --- HEADER ---
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18.5);
  doc.setTextColor(17, 17, 17);
  doc.text(pdfSafe(data.name), pageWidth / 2, y, { align: "center" });
  y += 5;

  if (data.subtitle.trim()) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(68, 68, 68);
    doc.text(pdfSafe(data.subtitle), pageWidth / 2, y, { align: "center" });
    y += 4.6;
  }

  // Centered contact row with clickable links
  const contactParts: { text: string; url?: string; isLink?: boolean }[] = [
    { text: pdfSafe(data.location) },
    { text: pdfSafe(data.phone), url: `tel:${data.phone.replace(/\s/g, "")}` },
    { text: data.email, url: `mailto:${data.email}`, isLink: true },
    { text: "LinkedIn", url: data.linkedin, isLink: true },
    { text: "GitHub", url: data.github, isLink: true },
    { text: "Portfolio", url: data.portfolioUrl, isLink: true },
  ];

  const sep = "  |  ";
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  const totalContactWidth = contactParts.reduce(
    (sum, part, idx) =>
      sum +
      doc.getTextWidth(part.text) +
      (idx < contactParts.length - 1 ? doc.getTextWidth(sep) : 0),
    0,
  );
  let cx = (pageWidth - totalContactWidth) / 2;
  contactParts.forEach((part, idx) => {
    const w = doc.getTextWidth(part.text);
    if (part.isLink && part.url) {
      doc.setTextColor(17, 85, 204);
      doc.textWithLink(part.text, cx, y, { url: part.url });
      doc.setDrawColor(17, 85, 204);
      doc.setLineWidth(0.18);
      doc.line(cx, y + 0.6, cx + w, y + 0.6);
    } else if (part.url) {
      doc.setTextColor(51, 51, 51);
      doc.textWithLink(part.text, cx, y, { url: part.url });
    } else {
      doc.setTextColor(51, 51, 51);
      doc.text(part.text, cx, y);
    }
    cx += w;
    if (idx < contactParts.length - 1) {
      doc.setTextColor(120, 120, 120);
      doc.text(sep, cx, y);
      cx += doc.getTextWidth(sep);
    }
  });
  y += 3.2;

  // --- SUMMARY ---
  if (data.summary.trim()) {
    sectionHeading("Professional Summary");
    drawWrapped(data.summary.trim(), marginX, contentWidth, 3.9, 8.7);
  }

  // --- TECHNICAL SKILLS ---
  if (data.skills.length > 0) {
    sectionHeading("Technical Skills");
    for (const group of data.skills) {
      drawLabeledLine(group.title, group.items.join(", "), 3.75);
    }
  }

  // --- PROFESSIONAL EXPERIENCE ---
  if (data.experience.length > 0) {
    sectionHeading("Professional Experience");
    for (const exp of data.experience) {
      ensureSpace(9);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.2);
      doc.setTextColor(17, 17, 17);
      doc.text(pdfSafe(`${exp.role} - ${exp.company}`), marginX, y);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(51, 51, 51);
      doc.text(pdfSafe(exp.period), pageWidth - marginX, y, { align: "right" });
      y += 3.9;

      if (exp.location) {
        doc.setFont("helvetica", "italic");
        doc.setFontSize(8.3);
        doc.setTextColor(75, 75, 75);
        doc.text(pdfSafe(exp.location), marginX, y);
        y += 3.7;
      }

      for (const pt of exp.points) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8.5);
        doc.setTextColor(34, 34, 34);
        const lines = doc.splitTextToSize(
          pdfSafe(pt),
          contentWidth - 4.5,
        ) as string[];
        lines.forEach((line, li) => {
          ensureSpace(3.7);
          if (li === 0) {
            doc.text("•", marginX + 1.2, y);
          }
          doc.text(line, marginX + 4.5, y);
          y += 3.65;
        });
      }
      y += 1.6;
    }
  }

  // --- KEY PROJECTS ---
  if (data.projects.length > 0) {
    sectionHeading("Key Projects");
    for (const proj of data.projects) {
      ensureSpace(8);
      const titleText = pdfSafe(`${proj.name} - ${proj.subtitle}`);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.9);
      doc.setTextColor(17, 17, 17);
      doc.text(titleText, marginX, y);
      let px = marginX + doc.getTextWidth(titleText);

      if (proj.playUrl) {
        const badge = " [Play Store]";
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.9);
        doc.setTextColor(17, 85, 204);
        doc.textWithLink(badge, px, y, { url: proj.playUrl });
        px += doc.getTextWidth(badge);
      }

      const stackText = pdfSafe(`  -  ${proj.stack.join(" | ")}`);
      doc.setFont("helvetica", "italic");
      doc.setFontSize(7.9);
      doc.setTextColor(75, 75, 75);
      const remainingWidth = pageWidth - marginX - px;
      if (remainingWidth > 22 && doc.getTextWidth(stackText) <= remainingWidth) {
        doc.text(stackText, px, y);
        y += 3.8;
      } else {
        y += 3.6;
        drawWrapped(proj.stack.join(" | "), marginX, contentWidth, 3.4, 7.9, "italic", [75, 75, 75]);
      }

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(34, 34, 34);
      const descLines = doc.splitTextToSize(
        pdfSafe(proj.description),
        contentWidth - 4.5,
      ) as string[];
      descLines.forEach((line, li) => {
        ensureSpace(3.6);
        if (li === 0) doc.text("•", marginX + 1.2, y);
        doc.text(line, marginX + 4.5, y);
        y += 3.6;
      });
      y += 1.4;
    }
  }

  // --- EDUCATION ---
  if (data.education.length > 0) {
    sectionHeading("Education");
    for (const edu of data.education) {
      ensureSpace(7.5);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.9);
      doc.setTextColor(17, 17, 17);
      doc.text(pdfSafe(edu.degree), marginX, y);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(51, 51, 51);
      doc.text(pdfSafe(edu.period), pageWidth - marginX, y, { align: "right" });
      y += 3.8;

      const schoolLine = edu.note ? `${edu.school} - ${edu.note}` : edu.school;
      drawWrapped(schoolLine, marginX, contentWidth, 3.6, 8.3, "italic", [75, 75, 75]);
      y += 0.8;
    }
  }

  // --- SOFT SKILLS & LANGUAGES ---
  if (data.includeSoftSkills) {
    sectionHeading("Soft Skills & Languages");
    drawLabeledLine("Soft Skills", data.softSkills.join(", "), 3.8);
    drawLabeledLine(
      "Languages",
      data.languages.map((l) => `${l.name} (${l.level})`).join(", "),
      3.8,
    );
  }

  doc.save(`${FILE_BASE}.pdf`);
}

/** Generate and download an editable Word-compatible (.doc) resume matching the same format. */
export function downloadResumeDoc(data: ResumeExportData): void {
  const section = (title: string, body: string) => `
    <h2 style="font-size:10.5pt;font-weight:bold;text-transform:uppercase;letter-spacing:0.4pt;border-bottom:1pt solid #222;padding-bottom:2pt;margin:10pt 0 4pt 0;color:#111;">${escapeHtml(title)}</h2>
    ${body}
  `;

  const html = `
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(data.name)} - Resume</title>
  <style>
    @page { size: A4; margin: 12mm; }
    body { font-family: Calibri, Arial, sans-serif; font-size: 9.5pt; color: #222; line-height: 1.32; }
    a { color: #1155cc; text-decoration: underline; }
    ul { margin: 2pt 0 4pt 14pt; padding: 0; }
    li { margin-bottom: 1.5pt; }
    p { margin: 1.5pt 0; }
  </style>
</head>
<body>
  <div style="text-align:center;margin-bottom:6pt;">
    <h1 style="font-size:20pt;margin:0;color:#111;">${escapeHtml(data.name)}</h1>
    ${data.subtitle ? `<p style="font-size:10.5pt;color:#444;margin:2pt 0;">${escapeHtml(data.subtitle)}</p>` : ""}
    <p style="font-size:8.8pt;color:#333;">
      ${escapeHtml(data.location)} |
      <a href="tel:${escapeHtml(data.phone.replace(/\s/g, ""))}" style="color:#333;text-decoration:none;">${escapeHtml(data.phone)}</a> |
      <a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a> |
      <a href="${safeUrl(data.linkedin)}">LinkedIn</a> |
      <a href="${safeUrl(data.github)}">GitHub</a> |
      <a href="${safeUrl(data.portfolioUrl)}">Portfolio</a>
    </p>
  </div>
  ${data.summary.trim() ? section("Professional Summary", `<p style="text-align:justify;">${escapeHtml(data.summary)}</p>`) : ""}
  ${
    data.skills.length > 0
      ? section(
          "Technical Skills",
          data.skills
            .map(
              (g) =>
                `<p><strong>${escapeHtml(g.title)}:</strong> ${escapeHtml(g.items.join(", "))}</p>`,
            )
            .join(""),
        )
      : ""
  }
  ${
    data.experience.length > 0
      ? section(
          "Professional Experience",
          data.experience
            .map(
              (exp) => `
              <table style="width:100%;border-collapse:collapse;margin-top:4pt;">
                <tr>
                  <td style="font-weight:bold;color:#111;">${escapeHtml(exp.role)} — ${escapeHtml(exp.company)}</td>
                  <td style="text-align:right;color:#333;font-size:9pt;">${escapeHtml(exp.period)}</td>
                </tr>
              </table>
              ${exp.location ? `<p style="font-style:italic;color:#444;font-size:8.8pt;">${escapeHtml(exp.location)}</p>` : ""}
              <ul>${exp.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}</ul>
            `,
            )
            .join(""),
        )
      : ""
  }
  ${
    data.projects.length > 0
      ? section(
          "Key Projects",
          data.projects
            .map(
              (p) => `
              <p style="margin-top:4pt;">
                <strong>${escapeHtml(p.name)} — ${escapeHtml(p.subtitle)}</strong>
                ${p.playUrl ? ` <a href="${safeUrl(p.playUrl)}">[Play Store]</a>` : ""}
                <span style="font-style:italic;color:#444;"> — ${escapeHtml(p.stack.join(" | "))}</span>
              </p>
              <ul><li>${escapeHtml(p.description)}</li></ul>
            `,
            )
            .join(""),
        )
      : ""
  }
  ${
    data.education.length > 0
      ? section(
          "Education",
          data.education
            .map(
              (edu) => `
              <table style="width:100%;border-collapse:collapse;margin-top:3pt;">
                <tr>
                  <td style="font-weight:bold;color:#111;">${escapeHtml(edu.degree)}</td>
                  <td style="text-align:right;color:#333;font-size:9pt;">${escapeHtml(edu.period)}</td>
                </tr>
              </table>
              <p style="font-style:italic;color:#444;font-size:8.8pt;">${escapeHtml(edu.school)}${edu.note ? ` — ${escapeHtml(edu.note)}` : ""}</p>
            `,
            )
            .join(""),
        )
      : ""
  }
  ${
    data.includeSoftSkills
      ? section(
          "Soft Skills & Languages",
          `
          <p><strong>Soft Skills:</strong> ${escapeHtml(data.softSkills.join(", "))}</p>
          <p><strong>Languages:</strong> ${escapeHtml(data.languages.map((l) => `${l.name} (${l.level})`).join(", "))}</p>
          `,
        )
      : ""
  }
</body>
</html>`;

  const blob = new Blob(["\ufeff", html], {
    type: "application/msword;charset=utf-8",
  });
  triggerDownload(blob, `${FILE_BASE}.doc`);
}

/** Build default resume export data straight from profile.ts. */
export function getDefaultResumeData(): ResumeExportData {
  const portfolioUrl =
    typeof window !== "undefined" && window.location.origin
      ? window.location.origin
      : "https://sagar-gaydhane.vercel.app";

  return {
    name: profile.name,
    subtitle: `${profile.role} | ${profile.tagline}`,
    location: profile.location,
    phone: profile.phone,
    email: profile.email,
    linkedin: profile.linkedin,
    github: profile.github,
    portfolioUrl,
    summary: profile.summary,
    skills: skillGroups.map((g) => ({ title: g.title, items: g.items })),
    experience: experience.map((e) => ({
      role: e.role,
      company: e.company,
      period: e.period,
      location: e.location,
      points: e.points,
    })),
    projects: projects.map((p) => ({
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
    includeSoftSkills: true,
  };
}
