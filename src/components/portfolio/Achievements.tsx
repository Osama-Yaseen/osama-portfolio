import { Users, Store, Languages, ShieldCheck, Radio, GraduationCap } from "lucide-react";
import { Reveal } from "@/hooks/use-reveal";
import { SectionHeading } from "./SectionHeading";

const items = [
  { icon: Users, title: "500K+ user app revamp", body: "Leading the Al Ameed Coffee app modernization." },
  { icon: Store, title: "Published to both stores", body: "Apps live on App Store and Google Play." },
  { icon: Languages, title: "Bilingual AR/EN apps", body: "Full RTL and production localization." },
  { icon: ShieldCheck, title: "Government-grade migration", body: "Xamarin → Flutter without feature loss." },
  { icon: Radio, title: "Real-time IoT shipped", body: "SignalR live data + Firebase + Grafana." },
  { icon: GraduationCap, title: "Enterprise & university clients", body: "From academic apps to coffee retail and IoT." },
];

export function Achievements() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Impact"
          title={<>Outcomes that <span className="text-gradient">ship and scale</span></>}
        />
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 60}>
              <div className="bento-card h-full p-6">
                <div className="grid h-11 w-11 place-items-center rounded-xl text-primary-foreground"
                  style={{ background: "var(--gradient-primary)" }}>
                  <it.icon className="h-5 w-5" />
                </div>
                <div className="mt-4 font-display text-lg font-semibold">{it.title}</div>
                <div className="mt-1 text-sm text-muted-foreground">{it.body}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}