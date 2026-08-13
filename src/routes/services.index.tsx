import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Smartphone, Sparkles, Activity, Wrench, Layers } from "lucide-react";
import { PageHeader } from "@/components/site";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services — Sagar Gaydhane, Android Developer" },
      {
        name: "description",
        content: "Android app development services including native development, AI integrations, real-time systems, and app optimization.",
      },
    ],
  }),
  component: Services,
});

const servicesList = [
  {
    title: "Native Android Development",
    icon: Smartphone,
    description: "Building robust, scalable applications from scratch using Kotlin, MVVM, and Clean Architecture. Focusing on high performance, clean code, and exceptional user experiences.",
    highlight: "App Architecture",
    tags: ["Kotlin", "MVVM", "Jetpack", "Clean Architecture"],
  },
  {
    title: "Cross-Platform Development",
    icon: Layers,
    description: "Building high-quality cross-platform mobile applications for both iOS and Android using React Native. Delivering a native-like experience with a single codebase.",
    highlight: "React Native",
    tags: ["React Native", "iOS", "Android", "JavaScript"],
  },
  {
    title: "AI Feature Integration",
    icon: Sparkles,
    description: "Integrating modern AI-driven features like conversational interfaces, smart recommendations, and content generators directly into existing or new applications.",
    highlight: "Generative AI",
    tags: ["Conversational AI", "Prompt Engineering", "OpenAI API"],
  },
  {
    title: "Real-time Systems",
    icon: Activity,
    description: "Implementing complex real-time functionality including live chat, driver tracking, and instant data updates using WebSockets and Firebase infrastructure.",
    highlight: "Low Latency",
    tags: ["WebSockets", "Socket.IO", "Firebase Realtime DB"],
  },
  {
    title: "App Optimization",
    icon: Wrench,
    description: "Deep-dive debugging of ANRs, fixing elusive memory leaks, improving performance bottlenecks, and setting up reliable CI/CD delivery pipelines.",
    highlight: "Maintenance",
    tags: ["Memory Leaks", "ANR", "CI/CD", "Profiler"],
  },
];

function Services() {
  return (
    <div>
      <PageHeader
        eyebrow="What I can do for you"
        title="Specialized Services"
        intro="I offer end-to-end Android development services, from initial architecture planning to integrating advanced AI and real-time systems."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="grid gap-6 md:grid-cols-2">
          {servicesList.map((service, index) => (
            <article
              key={service.title}
              className={`surface-card group flex flex-col p-8 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/20 ${
                index === 0 ? "md:col-span-2 md:p-12" : "md:col-span-1"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className={`flex items-center justify-center rounded-2xl bg-primary/10 text-primary ${index === 0 ? 'h-16 w-16' : 'h-12 w-12'}`}>
                  <service.icon className={index === 0 ? "size-8" : "size-6"} />
                </div>
                <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary">
                  {service.highlight}
                </span>
              </div>
              <h2 className={`mt-6 font-extrabold tracking-tight ${index === 0 ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>
                {service.title}
              </h2>
              <p className="mt-4 flex-1 text-base leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-surface-strong px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-6">Need a custom solution not listed here?</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-primary/40"
          >
            Let's discuss your project <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
