import { createFileRoute } from "@tanstack/react-router";
import { Download, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader, resumeFileName, resumeUrl } from "@/components/site";
import { ContactForm } from "@/components/contact-form";
import { profile } from "@/data/profile";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Sagar Gaydhane — Android Developer" },
      {
        name: "description",
        content:
          "Get in touch with Sagar Gaydhane, Android Developer in Nagpur, India. Available as an immediate joiner for Android and React Native roles.",
      },
      { property: "og:title", content: "Contact Sagar Gaydhane" },
      {
        property: "og:description",
        content:
          "Email or call Sagar Gaydhane — Android Developer, immediate joiner, based in Nagpur, India.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const items = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    {
      icon: Phone,
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
    },
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Contact"
        title="Let's build something"
        intro={`Open to Android and cross-platform mobile roles. ${profile.tagline} — usually reply within a day.`}
      />

      <section className="mx-auto max-w-4xl px-5 py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {items.map((i) => (
            <article key={i.label} className="surface-card p-6">
              <i.icon className="size-5 text-primary" />
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {i.label}
              </p>
              {i.href ? (
                <a
                  href={i.href}
                  className="mt-2 block break-words text-sm font-medium transition-colors hover:text-primary"
                >
                  {i.value}
                </a>
              ) : (
                <p className="mt-2 text-sm font-medium">{i.value}</p>
              )}
            </article>
          ))}
        </div>

        <div className="mt-8">
          <ContactForm />
        </div>

        <div className="surface-card mt-8 flex flex-col items-start gap-5 p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-bold">Prefer the resume first?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Grab the full PDF, or email me directly for availability and relevant work.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={resumeUrl}
              download={resumeFileName}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-border bg-surface px-6 py-3 text-sm font-semibold transition-colors hover:border-primary/50"
            >
              <Download className="size-4" /> Download resume
            </a>
            <a
              href={`mailto:${profile.email}?subject=Android%20Developer%20Opportunity`}
              className="glow inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Email me
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

