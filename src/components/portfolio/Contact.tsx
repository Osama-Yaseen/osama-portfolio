import { useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";
import { Reveal } from "@/hooks/use-reveal";
import { SectionHeading } from "./SectionHeading";

const EMAIL = "osama.shehdeh.yaseen@gmail.com";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "—"}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} <${form.email}>`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Contact"
          title={<>Let's build something <span className="text-gradient">great together</span></>}
          description="Tell me about your app idea, team, or project. I usually reply within a day."
        />
        <div className="grid gap-6 md:grid-cols-5">
          <Reveal className="md:col-span-3">
            <form onSubmit={onSubmit} className="bento-card p-6 md:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs text-muted-foreground">Name</span>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm outline-none transition focus:border-primary"
                    placeholder="Your name"
                  />
                </label>
                <label className="block">
                  <span className="text-xs text-muted-foreground">Email</span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm outline-none transition focus:border-primary"
                    placeholder="you@company.com"
                  />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="text-xs text-muted-foreground">Message</span>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1 w-full resize-none rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm outline-none transition focus:border-primary"
                  placeholder="What are you building?"
                />
              </label>
              <button
                type="submit"
                className="mt-5 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-primary-foreground shadow-[0_10px_40px_-10px_rgba(79,70,229,0.7)]"
                style={{ background: "var(--gradient-primary)" }}
              >
                Send message <Send className="h-4 w-4" />
              </button>
            </form>
          </Reveal>

          <div className="grid gap-4 md:col-span-2">
            {[
              { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
              { icon: Phone, label: "Phone", value: "+962 78 254 2456", href: "tel:+962782542456" },
              { icon: MapPin, label: "Location", value: "Amman, Jordan" },
              { icon: Github, label: "GitHub", value: "github.com/osama-yasin", href: "#" },
              { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/osama-yasin", href: "#" },
            ].map((c, i) => (
              <Reveal key={c.label} delay={i * 60}>
                <a
                  href={c.href ?? "#"}
                  className="bento-card flex items-center gap-4 p-4"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-xl text-primary-foreground"
                    style={{ background: "var(--gradient-primary)" }}>
                    <c.icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-muted-foreground">{c.label}</div>
                    <div className="truncate text-sm font-medium">{c.value}</div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}