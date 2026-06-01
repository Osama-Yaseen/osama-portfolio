import { Layers, Boxes, Languages, Flame } from "lucide-react";
import { Reveal } from "@/hooks/use-reveal";
import { SectionHeading } from "./SectionHeading";

const highlights = [
  { icon: Layers, title: "Clean Architecture", body: "MVVM, feature-first modules, testable layers." },
  { icon: Boxes, title: "State management", body: "Riverpod, BLoC/Cubit, Provider, GetX." },
  { icon: Languages, title: "Bilingual AR/EN", body: "Full RTL support and production localization." },
  { icon: Flame, title: "Firebase native", body: "Auth, Firestore, Storage, Messaging, Crashlytics." },
];

export function About() {
  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="About me"
          title={<>Mobile engineer focused on <span className="text-gradient">shipping</span>.</>}
        />
        <div className="grid gap-6 md:grid-cols-5">
          <Reveal className="md:col-span-3">
            <div className="bento-card p-8 md:p-10">
              <p className="text-lg leading-relaxed text-foreground/90">
                I'm a Senior Flutter Developer with a Computer Science degree
                (GPA 3.7) and four years of hands-on production experience.
                I build cross-platform apps end-to-end — from architecture and
                state management to Firebase integration, localization, and
                publishing on the App Store and Google Play.
              </p>
              <p className="mt-4 text-muted-foreground">
                I currently lead Flutter work at Al Ameed Coffee and Smart Eye
                Global, where I'm modernizing a 500K+ user e-commerce app and
                shipping a real-time IoT platform for smart energy and water
                devices. Before that I migrated a government-grade app from
                Xamarin to Flutter at eSense, and built academic mobile apps
                for Al-Ahliyya Amman University.
              </p>
              <p className="mt-4 text-muted-foreground">
                I care about clean code, scalable architecture, and apps that
                feel fast and reliable in users' hands.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 md:col-span-2 sm:grid-cols-2 md:grid-cols-1">
            {highlights.map((h, i) => (
              <Reveal key={h.title} delay={120 + i * 80}>
                <div className="bento-card flex h-full items-start gap-4 p-6">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-primary-foreground"
                    style={{ background: "var(--gradient-primary)" }}>
                    <h.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display font-semibold">{h.title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{h.body}</div>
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