import { useEffect } from "react";

/**
 * Fixed ambient background: animated aurora blobs + subtle grain.
 * Also wires a global pointermove listener that writes --mx / --my onto
 * any .bento-card under the cursor so the spotlight CSS in styles.css lights up.
 */
export function AmbientBackground() {
  useEffect(() => {
    let raf = 0;
    let lastX = 0;
    let lastY = 0;
    const onMove = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = document.elementFromPoint(lastX, lastY);
        if (!el) return;
        const card = (el as Element).closest(".bento-card") as HTMLElement | null;
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${lastX - r.left}px`);
        card.style.setProperty("--my", `${lastY - r.top}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className="aurora-blob a"
        style={{
          top: "-12%",
          left: "-8%",
          width: "46vw",
          height: "46vw",
          background:
            "radial-gradient(circle, oklch(0.62 0.22 275 / 0.55), transparent 60%)",
        }}
      />
      <div
        className="aurora-blob b"
        style={{
          bottom: "-15%",
          right: "-10%",
          width: "52vw",
          height: "52vw",
          background:
            "radial-gradient(circle, oklch(0.55 0.2 305 / 0.45), transparent 60%)",
        }}
      />
      <div
        className="aurora-blob"
        style={{
          top: "30%",
          left: "40%",
          width: "30vw",
          height: "30vw",
          opacity: 0.35,
          background:
            "radial-gradient(circle, oklch(0.65 0.18 240 / 0.45), transparent 60%)",
        }}
      />
      <div className="absolute inset-0 noise" />
    </div>
  );
}