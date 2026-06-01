import { Smartphone, Network, Database, Wrench, Rocket } from "lucide-react";
import { Reveal } from "@/hooks/use-reveal";
import { SectionHeading } from "./SectionHeading";

const groups = [
  {
    icon: Smartphone,
    title: "Mobile Development",
    items: ["Flutter", "Dart", "Material 3", "Cupertino", "Adaptive UI", "Animations"],
  },
  {
    icon: Network,
    title: "Architecture & State",
    items: ["Clean Architecture", "MVVM", "Riverpod", "BLoC / Cubit", "Provider", "GetX", "GoRouter"],
  },
  {
    icon: Database,
    title: "Backend & APIs",
    items: ["Firebase Auth", "Firestore", "Storage", "FCM", "REST", "Dio", "SignalR", "SQLite", "SQL Server"],
  },
  {
    icon: Wrench,
    title: "Tools",
    items: ["Git", "Azure DevOps", "TFS", "Jira", "Figma", "Postman"],
  },
  {
    icon: Rocket,
    title: "App Publishing",
    items: ["App Store", "Google Play", "In-App Purchases", "Push Notifications", "Localization AR/EN", "Maps"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Skills & Tech"
          title={<>The stack behind <span className="text-gradient">production apps</span></>}
          description="From idea to store — the toolkit I use day to day."
        />
        <div className="grid gap-6 md:grid-cols-6">
          {groups.map((g, i) => (
            <Reveal
              key={g.title}
              delay={i * 80}
              className={i < 2 ? "md:col-span-3" : "md:col-span-2"}
            >
              <div className="bento-card h-full p-6">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl text-primary-foreground"
                    style={{ background: "var(--gradient-primary)" }}>
                    <g.icon className="h-5 w-5" />
                  </div>
                  <div className="font-display text-lg font-semibold">{g.title}</div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span
                      key={it}
                      className="rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs text-foreground/90"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}