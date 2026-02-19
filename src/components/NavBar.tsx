import { useEffect, useState } from "react";
import { Menu, Github, Linkedin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const sections = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function NavBar() {
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0.01 }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto max-w-6xl px-4">
        <div className="mt-4 rounded-xl border border-border/60 bg-card/60 backdrop-blur supports-[backdrop-filter]:bg-card/40 shadow-[var(--shadow-elegant)]">
          <div className="flex items-center justify-between px-4 py-3">
            <a href="#hero" className="font-display text-lg tracking-wide" onClick={(e)=>{e.preventDefault();scrollTo('hero')}}>
              <span className="bg-clip-text">Portfolio</span>
            </a>
            <div className="hidden md:flex items-center gap-1">
              {sections.map((s) => (
                <Button
                  key={s.id}
                  variant={active === s.id ? "default" : "ghost"}
                  className="font-medium"
                  onClick={() => scrollTo(s.id)}
                >
                  {s.label}
                </Button>
              ))}
              <div className="ml-2 flex items-center gap-1">
                <a href="https://github.com/" aria-label="GitHub" className="p-2 rounded-md hover:bg-muted/50 transition-colors" target="_blank" rel="noreferrer">
                  <Github className="h-5 w-5" />
                </a>
                <a href="https://linkedin.com/" aria-label="LinkedIn" className="p-2 rounded-md hover:bg-muted/50 transition-colors" target="_blank" rel="noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="https://instagram.com/" aria-label="Instagram" className="p-2 rounded-md hover:bg-muted/50 transition-colors" target="_blank" rel="noreferrer">
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
              
            </div>
            <button
              className="md:hidden p-2 rounded-md hover:bg-muted/60"
              aria-label="Toggle menu"
              onClick={() => setOpen((o) => !o)}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
          {open && (
            <div className="md:hidden border-t border-border/60 px-2 py-2">
              <div className="grid gap-1">
                {sections.map((s) => (
                  <Button
                    key={s.id}
                    variant={active === s.id ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => scrollTo(s.id)}
                  >
                    {s.label}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
