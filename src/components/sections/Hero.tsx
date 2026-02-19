import { useEffect, useRef, useState } from "react";
import heroBg from "@/assets/hero-glass-dark.jpg";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import BokehParticles from "@/components/BokehParticles";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 30 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setPos({ x, y });
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section id="hero" aria-label="Hero" className="relative pt-28 scroll-mt-24">
      <div
        ref={ref}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl border border-border/60 bg-card/40 backdrop-blur supports-[backdrop-filter]:bg-card/30 shadow-[var(--shadow-glow)]"
      >
        <img
          src={heroBg}
          alt="Abstract glassmorphic gradient background"
          className="h-[80vh] md:h-[88vh] w-full object-cover"
          loading="eager"
        />
        <BokehParticles />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(600px at ${pos.x}% ${pos.y}%, hsla(var(--primary)/0.25), transparent 55%)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/20 to-background/10" />
        <div className="absolute inset-0 grid place-items-center px-6">
          <div className="max-w-3xl text-center animate-enter">
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-tight leading-tight">
              Hi, I'm <span className="bg-[var(--gradient-primary)] bg-clip-text">Gopinath Gatakala</span>
              <br className="hidden sm:block" /> <span className="text-3xl sm:text-4xl md:text-5xl">a Full Stack Web Developer, MERN Stack developer</span>
            </h1>
            <p className="mt-4 text-muted-foreground text-lg md:text-xl">
              Highly motivated IT student and MERN-stack developer fresher. I build scalable, user-focused web apps with clean code and performance.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button size="lg" className="hover-scale" onClick={()=>document.getElementById('projects')?.scrollIntoView({behavior:'smooth'})}>
                View Projects <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="hover-scale" onClick={()=>document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}>
                Contact Me
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
