import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";
import { Reveal } from "@/hooks/use-reveal";
import profilePhoto from "@/assets/osama-yasin.jpg.asset.json";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="absolute inset-0 -z-10 bg-grid" />
      <div
        className="absolute inset-x-0 top-0 -z-10 h-[520px]"
        style={{ background: "var(--gradient-glow)" }}
      />

      <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-3">
        {/* Headline tile */}
        <Reveal className="md:col-span-2">
          <div className="bento-card glow-ring p-8 md:p-10">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-secondary/60 px-3 py-1.5 text-xs font-medium tracking-wide text-muted-foreground backdrop-blur">
              <span className="ping-dot h-1.5 w-1.5 rounded-full bg-primary" />
              <Sparkles className="h-3 w-3 text-primary" />
              Available for senior Flutter roles & contracts
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] sm:text-5xl md:text-6xl">
              Senior Flutter Developer<br />
              shipping <span className="text-gradient">production mobile apps</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground md:text-lg">
              I'm Osama Yasin — a Flutter engineer from Amman building scalable
              cross-platform apps with Clean Architecture, Riverpod, and Firebase.
              From a 500K+ user e-commerce platform to IoT energy monitoring, I
              ship apps people actually use.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-primary-foreground shadow-[0_10px_40px_-10px_rgba(79,70,229,0.7)]"
                style={{ background: "var(--gradient-primary)" }}
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </a>
              <a
                href="/osama-yasin-cv.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-3 text-sm font-medium hover:bg-secondary"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                <Mail className="h-4 w-4" /> Contact Me
              </a>
            </div>
          </div>
        </Reveal>

        {/* Phone tile */}
        <Reveal delay={120}>
          <div className="bento-card relative flex h-full items-end overflow-hidden p-0">
            <img
              src={profilePhoto.url}
              alt="Osama Yasin — Senior Flutter Developer"
              loading="eager"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
            <div className="relative z-10 p-6">
              <div className="font-display text-lg font-semibold">Osama Yasin</div>
              <div className="text-sm text-muted-foreground">Amman, Jordan · Senior Flutter Dev</div>
            </div>
          </div>
        </Reveal>

        {/* Stat tiles */}
        {[
          { k: "4+", v: "Years building Flutter apps" },
          { k: "500K+", v: "User app revamped (Al Ameed)" },
          { k: "iOS + Android", v: "Shipped to both stores" },
        ].map((s, i) => (
          <Reveal key={s.v} delay={180 + i * 80}>
            <div className="bento-card p-6">
              <div className="font-display text-3xl font-semibold text-gradient">
                {s.k}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{s.v}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}