import { Reveal } from "@/hooks/use-reveal";
import { SectionHeading } from "./SectionHeading";

const jobs = [
  {
    role: "Senior Flutter Developer",
    company: "Al Ameed Coffee Cooperation",
    period: "2025 — Present",
    bullets: [
      "Leading the revamp of a 500K+ user e-commerce app for coffee ordering and pickup.",
      "Rebuilt the codebase on Clean Architecture + MVVM with full AR/EN localization.",
      "Focused on performance, scalability, and a smoother end-to-end UX.",
    ],
    tags: ["Flutter", "Clean Architecture", "MVVM", "Localization"],
  },
  {
    role: "Senior Flutter Developer",
    company: "Smart Eye Global Company",
    period: "2025 — Present",
    bullets: [
      "Designed and launched a cross-platform IoT app for real-time monitoring and control of smart energy and water devices.",
      "Integrated SignalR live data, Firebase auth and notifications, and Grafana dashboards.",
      "Delivered core modules: device monitoring, social, and reporting.",
    ],
    tags: ["Flutter", "SignalR", "Firebase", "IoT", "Grafana"],
  },
  {
    role: "Mobile Developer",
    company: "eSense Software Company",
    period: "2022 — 2025",
    bullets: [
      "Migrated a government-grade app from Xamarin to Flutter with no feature loss.",
      "Delivered offline-first modules (correspondence, news, events) with Firebase integration.",
      "Improved performance and stability across Android and iOS builds.",
    ],
    tags: ["Flutter", "Xamarin → Flutter", "Offline-first", "Firebase"],
  },
  {
    role: "Mobile & Web Developer",
    company: "Al-Ahliyya Amman University",
    period: "2021 — 2022",
    bullets: [
      "Built and published cross-platform apps (Flutter & Ionic) for Android and iOS.",
      "Delivered leave requests, reports, announcements, and academic workflows.",
      "Integrated REST APIs and Firebase across the academic ecosystem.",
    ],
    tags: ["Flutter", "Ionic", "REST APIs", "Firebase"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-4">
        <SectionHeading
          eyebrow="Experience"
          title={<>Four years of <span className="text-gradient">real production</span> mobile work</>}
        />
        <div className="relative">
          <div className="absolute left-4 top-2 bottom-2 hidden w-px bg-gradient-to-b from-primary/60 via-border to-transparent md:block md:left-1/2" />
          <div className="space-y-6">
            {jobs.map((j, i) => (
              <Reveal key={j.company} delay={i * 80}>
                <div className={`relative md:grid md:grid-cols-2 md:gap-10 ${i % 2 ? "md:[&>div]:col-start-2" : ""}`}>
                  <div className="bento-card p-6 md:p-7">
                    <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-wider text-muted-foreground">
                      <span>{j.period}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    </div>
                    <div className="mt-2 font-display text-xl font-semibold">{j.role}</div>
                    <div className="text-sm text-primary">{j.company}</div>
                    <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                      {j.bullets.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {j.tags.map((t) => (
                        <span key={t} className="rounded-full border border-border bg-secondary/40 px-2.5 py-0.5 text-xs">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}