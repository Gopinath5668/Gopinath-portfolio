import React from "react";

export default function BokehParticles() {
  const blobs = [
    { top: "12%", left: "15%", size: 360, color: "primary", duration: "5s", delay: "-3s" },
    { top: "70%", left: "18%", size: 280, color: "accent", duration: "7s", delay: "-6s" },
    { top: "35%", left: "75%", size: 420, color: "primary", duration: "4s", delay: "-4s" },
    { top: "78%", left: "68%", size: 300, color: "primary", duration: "5s", delay: "-8s" },
    { top: "8%", left: "60%", size: 260, color: "accent", duration: "8s", delay: "-10s" },
  ] as const;

  const particles = Array.from({ length: 22 }).map((_, i) => ({
    top: `${(i * 37) % 90 + 5}%`,
    left: `${(i * 23) % 90 + 5}%`,
    size: (i % 3) + 2,
    duration: `${18 + (i % 7)}s`,
    delay: `${-i % 13}s`,
  }));

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true" role="presentation">
      {/* Bokeh blobs */}
      {blobs.map((b, idx) => (
        <span
          key={`blob-${idx}`}
          className="absolute rounded-full blur-3xl mix-blend-screen animate-bokeh"
          style={{
            top: b.top,
            left: b.left,
            width: b.size,
            height: b.size,
            background: `radial-gradient(circle at 30% 30%, hsl(var(--${b.color})/0.45), transparent 60%)`,
            opacity: 0.18,
            filter: "blur(40px)",
            animationDuration: b.duration,
            animationDelay: b.delay,
          }}
        />
      ))}

      {/* Subtle particles */}
      {particles.map((p, i) => (
        <span
          key={`p-${i}`}
          className="absolute rounded-full animate-drift"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            background: "hsl(var(--primary)/0.14)",
            borderRadius: "9999px",
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}
