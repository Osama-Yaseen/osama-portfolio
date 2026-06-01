import { ExternalLink, Apple, Play } from "lucide-react";
import { Reveal } from "@/hooks/use-reveal";
import { SectionHeading } from "./SectionHeading";
import { PhoneMockup } from "./PhoneMockup";

type Project = {
  name: string;
  tagline: string;
  role: string;
  features: string[];
  stack: string[];
  accent: string;
  mockup: { title: string; subtitle: string };
  links?: { label: string; href: string; icon: React.ComponentType<{ className?: string }> }[];
  span?: string;
};

const projects: Project[] = [
  {
    name: "Al Ameed Coffee",
    tagline: "E-commerce & pickup app for one of the region's largest coffee brands — revamped for 500K+ users.",
    role: "Senior Flutter Developer · Lead",
    features: [
      "Coffee ordering & in-store pickup flow",
      "Full AR/EN localization with RTL",
      "Clean Architecture + MVVM rebuild",
      "Performance and scalability focus",
    ],
    stack: ["Flutter", "Clean Architecture", "MVVM", "Firebase", "REST"],
    accent: "from-amber-500 to-rose-500",
    mockup: { title: "Al Ameed Coffee", subtitle: "Order · Pickup · Loyalty" },
    span: "md:col-span-2",
  },
  {
    name: "Slice — Bill Splitting",
    tagline: "AI-powered bill-splitting app that scans receipts, assigns items, and settles up with friends.",
    role: "Solo Developer",
    features: [
      "OpenAI Vision (OCR) receipt scanning",
      "Smart item assignment & tax/tip split",
      "Freemium model with subscription tiers",
      "In-app purchases & validation",
    ],
    stack: ["Flutter", "OpenAI Vision", "IAP", "Firebase"],
    accent: "from-primary to-primary-glow",
    mockup: { title: "Slice", subtitle: "Scan · Split · Settle" },
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/slice-split-bills-with-ai/id6757985452", icon: Apple },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.osama.slice.app", icon: Play },
    ],
  },
  {
    name: "Smart Energy IoT App",
    tagline: "Cross-platform IoT control app for smart energy & water devices with real-time monitoring.",
    role: "Senior Flutter Developer",
    features: [
      "SignalR live device data",
      "Firebase auth & push notifications",
      "Grafana dashboard integration",
      "Device, social, and reporting modules",
    ],
    stack: ["Flutter", "SignalR", "Firebase", "Grafana"],
    accent: "from-emerald-500 to-cyan-500",
    mockup: { title: "Smart Energy", subtitle: "Live · Control · Insights" },
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.smart.WTI", icon: Play },
    ],
  },
  {
    name: "Alebtisama Clinic",
    tagline: "Bilingual dental clinic app — doctors, services, branches, promotions, and appointment booking.",
    role: "Flutter Developer",
    features: [
      "Doctor profiles & services catalogue",
      "Clinic branches & contact info",
      "Promotions and announcements",
      "Appointment booking flow",
    ],
    stack: ["Flutter", "Riverpod", "REST", "Localization"],
    accent: "from-sky-500 to-indigo-500",
    mockup: { title: "Alebtisama", subtitle: "Care · Book · Visit" },
    links: [
      { label: "App Store", href: "https://apps.apple.com/jo/app/alebtisama/id6757681943", icon: Apple },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.alebtisama.app", icon: Play },
    ],
  },
  {
    name: "MovieMate",
    tagline: "Movie discovery & review app with a sleek UI, real-time data, and secure user accounts.",
    role: "Solo Developer",
    features: [
      "TMDb API integration",
      "User-generated reviews",
      "Firebase Auth & Firestore",
      "Polished, snappy UI",
    ],
    stack: ["Flutter", "GetX", "Firebase", "TMDb"],
    accent: "from-fuchsia-500 to-rose-500",
    mockup: { title: "MovieMate", subtitle: "Discover · Rate · Save" },
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.osamayasin.moviemate", icon: Play },
    ],
  },
  {
    name: "eSense Government App",
    tagline: "Migrated a government-grade Xamarin app to Flutter with offline-first modules.",
    role: "Mobile Developer",
    features: [
      "Xamarin → Flutter migration",
      "Offline-first correspondence",
      "News and events modules",
      "Firebase integration",
    ],
    stack: ["Flutter", "Firebase", "Offline-first"],
    accent: "from-slate-500 to-indigo-500",
    mockup: { title: "Gov App", subtitle: "Secure · Offline · Reliable" },
  },
  {
    name: "Al-Ahliyya University App",
    tagline: "Cross-platform academic app for students and staff with REST and Firebase backends.",
    role: "Mobile & Web Developer",
    features: [
      "Leave requests & approvals",
      "Academic reports",
      "Announcements & events",
      "Flutter + Ionic delivery",
    ],
    stack: ["Flutter", "Ionic", "REST", "Firebase"],
    accent: "from-violet-500 to-blue-500",
    mockup: { title: "AAU", subtitle: "Learn · Request · Track" },
    span: "md:col-span-2",
    links: [
      { label: "App Store", href: "https://apps.apple.com/jo/app/aau-portal/id1586515173", icon: Apple },
    ],
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Projects"
          title={<>Apps I've <span className="text-gradient">designed, built and shipped</span></>}
          description="A selection of production and personal apps across e-commerce, IoT, healthcare, education, and consumer."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={(i % 2) * 80} className={p.span}>
              <article className="bento-card flex h-full flex-col overflow-hidden p-6 md:p-7">
                <div className="flex flex-1 flex-col gap-6 md:flex-row">
                  <div className="flex-1">
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">{p.role}</div>
                    <h3 className="mt-1 font-display text-2xl font-semibold">{p.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{p.tagline}</p>

                    <ul className="mt-4 grid grid-cols-1 gap-1.5 text-sm text-foreground/90 sm:grid-cols-2">
                      {p.features.map((f) => (
                        <li key={f} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <span key={s} className="rounded-full border border-border bg-secondary/40 px-2.5 py-0.5 text-xs">
                          {s}
                        </span>
                      ))}
                    </div>

                    {p.links && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {p.links.map((l) => (
                          <a
                            key={l.label}
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs hover:bg-secondary"
                          >
                            <l.icon className="h-3.5 w-3.5" />
                            {l.label}
                            <ExternalLink className="h-3 w-3 opacity-60" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center justify-center md:w-[240px]">
                    <PhoneMockup
                      accent={p.accent}
                      title={p.mockup.title}
                      subtitle={p.mockup.subtitle}
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}