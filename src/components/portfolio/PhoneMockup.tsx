import { Coffee, Wifi, Battery, Signal } from "lucide-react";

export function PhoneMockup({
  accent = "from-primary to-primary-glow",
  title = "Al Ameed Coffee",
  subtitle = "Order · Pickup · Loyalty",
  variant = "coffee",
}: {
  accent?: string;
  title?: string;
  subtitle?: string;
  variant?: "coffee" | "iot" | "clinic" | "split" | "movie";
}) {
  return (
    <div className="relative mx-auto w-[240px] sm:w-[280px]">
      <div className="relative aspect-[9/19] rounded-[2.2rem] border border-border bg-[oklch(0.1_0.03_275)] p-2 shadow-[0_30px_80px_-20px_rgba(79,70,229,0.5)]">
        <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black/80" />
        <div className="relative h-full w-full overflow-hidden rounded-[1.7rem] bg-[oklch(0.16_0.04_275)]">
          {/* status bar */}
          <div className="flex items-center justify-between px-4 pt-3 text-[10px] text-foreground/80">
            <span>9:41</span>
            <div className="flex items-center gap-1">
              <Signal className="h-3 w-3" />
              <Wifi className="h-3 w-3" />
              <Battery className="h-3 w-3" />
            </div>
          </div>

          {/* header */}
          <div className={`mx-3 mt-3 rounded-2xl bg-gradient-to-br ${accent} p-4 text-primary-foreground`}>
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider opacity-90">
              <Coffee className="h-3 w-3" />
              <span>{subtitle}</span>
            </div>
            <div className="mt-2 font-display text-lg font-semibold leading-tight">
              {title}
            </div>
            <div className="mt-3 flex items-center justify-between text-[10px] opacity-90">
              <span>Today</span>
              <span>Pickup · 5 min</span>
            </div>
          </div>

          {/* content tiles */}
          <div className="mx-3 mt-3 grid grid-cols-2 gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square rounded-xl border border-border bg-card/60 p-2"
              >
                <div className="h-2 w-8 rounded-full bg-primary/60" />
                <div className="mt-2 h-1.5 w-12 rounded-full bg-foreground/20" />
                <div className="mt-1 h-1.5 w-8 rounded-full bg-foreground/10" />
                <div className="mt-auto pt-3 text-[10px] font-medium text-primary">
                  ${(2.4 + i).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {/* tab bar */}
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-around rounded-2xl border border-border bg-card/80 px-2 py-2 backdrop-blur">
            {["Home", "Menu", "Orders", "Me"].map((t, i) => (
              <div key={t} className="flex flex-col items-center gap-0.5">
                <div
                  className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-primary" : "bg-foreground/30"}`}
                />
                <span className="text-[8px] text-muted-foreground">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 blur-3xl opacity-60"
        style={{ background: "var(--gradient-glow)" }} />
      {/* unused variant arg to silence */}
      <span className="sr-only">{variant}</span>
    </div>
  );
}