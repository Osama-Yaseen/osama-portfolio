export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-muted-foreground md:flex-row">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-full text-[10px] font-bold text-primary-foreground"
            style={{ background: "var(--gradient-primary)" }}>OY</span>
          <span>© {new Date().getFullYear()} Osama Yasin. Built with Flutter energy.</span>
        </div>
        <div className="flex gap-4">
          <a href="#projects" className="hover:text-foreground">Projects</a>
          <a href="#services" className="hover:text-foreground">Services</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </div>
      </div>
    </footer>
  );
}