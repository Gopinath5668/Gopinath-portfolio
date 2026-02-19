import Reveal from "@/components/Reveal";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import InteractiveSection from "@/components/InteractiveSection";

const projects = [
  {
    title: "Apna Makaan",
    image: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c8e2?q=80&w=1200&auto=format&fit=crop",
    description: "Full-Stack Property Management System. Tech: MERN, REST APIs, JWT, Tailwind, Postman.",
    github: "https://github.com/Gopinath5668",
    demo: "#",
  },
  {
    title: "EdNow",
    image: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1200&auto=format&fit=crop",
    description: "LMS with role-based auth, course modules, progress tracking. MERN stack; tested by 20+ users.",
    github: "https://github.com/Gopinath5668",
    demo: "#",
  },
  {
    title: "Weather Mate",
    image: "https://images.unsplash.com/photo-1504386106331-3e4e71712b38?q=80&w=1200&auto=format&fit=crop",
    description: "React app to check current temperature of any city using OpenWeatherMap API.",
    github: "https://github.com/Gopinath5668",
    demo: "#",
  },
  {
    title: "Interview Room",
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?q=80&w=1200&auto=format&fit=crop",
    description: "Web app for online interviews with real-time chat, file sharing, and role switching.",
    github: "https://github.com/Gopinath5668",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <InteractiveSection id="projects" ariaLabel="Projects" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="font-display text-3xl md:text-4xl">Selected Projects</h2>
        </Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <Card className="group overflow-hidden border border-border/60 bg-card/60 backdrop-blur supports-[backdrop-filter]:bg-card/40">
                <CardHeader className="p-0">
                  <img src={p.image} alt={`${p.title} preview`} loading="lazy" className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                </CardHeader>
                <CardContent className="p-5">
                  <CardTitle className="text-lg">{p.title}</CardTitle>
                  <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                </CardContent>
                <CardFooter className="p-5 pt-0 flex gap-2">
                  <Button asChild size="sm" variant="outline">
                    <a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.title} GitHub link`}>GitHub</a>
                  </Button>
                  <Button asChild size="sm">
                    <a href={p.demo} target="_blank" rel="noreferrer" aria-label={`${p.title} live demo link`}>Live Demo</a>
                  </Button>
                </CardFooter>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </InteractiveSection>
  );
}
