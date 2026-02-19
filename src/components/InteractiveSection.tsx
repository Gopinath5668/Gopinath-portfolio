import React, { HTMLAttributes, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import BokehParticles from "@/components/BokehParticles";

interface InteractiveSectionProps extends HTMLAttributes<HTMLElement> {
  id?: string;
  ariaLabel?: string;
}

export default function InteractiveSection({
  id,
  ariaLabel,
  className,
  children,
  ...rest
}: InteractiveSectionProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [pos, setPos] = useState({ x: 50, y: 40 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setPos({ x, y });
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      ref={containerRef as any}
      id={id}
      aria-label={ariaLabel}
      className={cn("relative py-20 overflow-hidden", className)}
      {...rest}
    >
      {/* Interactive glow background */}
      <div className="pointer-events-none absolute inset-0">
        {/* Ambient bokeh + particles */}
        <BokehParticles />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(560px at ${pos.x}% ${pos.y}%, hsla(var(--primary)/0.18), transparent 55%)`,
          }}
        />
        {/* Subtle top-to-bottom vignette to add depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/20 to-background/40" />
      </div>

      <div className="relative">{children}</div>
    </section>
  );
}
