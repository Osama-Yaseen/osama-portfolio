import { Smartphone, Figma, UploadCloud, Database, Gauge } from "lucide-react";
import { Reveal } from "@/hooks/use-reveal";
import { SectionHeading } from "./SectionHeading";

const services = [
  { icon: Smartphone, title: "Flutter App Development", body: "End-to-end iOS & Android apps with Clean Architecture and modern state management." },
  { icon: Figma, title: "UI Implementation from Figma", body: "Pixel-accurate, responsive, and animated screens built straight from your design system." },
  { icon: UploadCloud, title: "App Store & Google Play Publishing", body: "Store assets, signing, builds, and rollout — handled cleanly the first time." },
  { icon: Database, title: "Firebase & API Integration", body: "Auth, Firestore, Storage, Messaging, and REST/SignalR integrations." },
  { icon: Gauge, title: "Maintenance & Performance", body: "Audit, refactor, and ship measurable improvements to existing Flutter apps." },
];

export function Services() {
  return (
    <section id="services" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Services"
          title={<>How I can <span className="text-gradient">help your team</span></>}
          description="Engagements range from full app builds to focused performance and publishing work."
        />
        <div className="grid gap-6 md:grid-cols-6">
          {services.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 80}
              className={i === 0 ? "md:col-span-3" : i === 1 ? "md:col-span-3" : "md:col-span-2"}
            >
              <div className="bento-card h-full p-6">
                <div className="grid h-11 w-11 place-items-center rounded-xl text-primary-foreground"
                  style={{ background: "var(--gradient-primary)" }}>
                  <s.icon className="h-5 w-5" />
                </div>
                <div className="mt-4 font-display text-lg font-semibold">{s.title}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.body}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}