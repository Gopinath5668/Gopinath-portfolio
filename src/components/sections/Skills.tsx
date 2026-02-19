import Reveal from "@/components/Reveal";
import InteractiveSection from "@/components/InteractiveSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Wrench, Library, Palette, Layers, Cpu, Database, MessageSquare } from "lucide-react";
const skills = [
  {
    title: "Scripting Languages",
    icon: Code2,
    items: ["JavaScript"],
  },
  {
    title: "Designing",
    icon: Palette,
    items: ["HTML5", "CSS3", "UI/UX"],
  },
  {
    title: "Libraries",
    icon: Library,
    items: ["ReactJs", "Mongoose"],
  },
  {
    title: "Frameworks",
    icon: Layers,
    items: ["ExpressJs", "Bootstrap", "Tailwind CSS"],
  },
  {
    title: "JavaScript RTE",
    icon: Cpu,
    items: ["NodeJs"],
  },
  {
    title: "Database",
    icon: Database,
    items: ["SQL", "MongoDb"],
  },
  {
    title: "Programming Languages",
    icon: Code2,
    items: ["Java", "Python"],
  },
  {
    title: "Tools",
    icon: Wrench,
    items: ["VS Code", "GitHub", "Copilet", "Figma", "Postman", "MongoDb Compass"]
  },
  {
    title: "Soft Skills",
    icon: MessageSquare,
    items: ["Managerial skills", "Analytical skills", "Adaptability", "Active listening"],
  },
];

export default function Skills() {
  return (
    <InteractiveSection id="skills" ariaLabel="Skills" className="bg-gradient-to-b from-background to-secondary/20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="font-display text-3xl md:text-4xl">Skills & Tech Stack</h2>
        </Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <Reveal key={s.title} delay={i * 60}>
              <Card className="border border-border/60 bg-card/60 backdrop-blur supports-[backdrop-filter]:bg-card/40 hover:shadow-[var(--shadow-elegant)] transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <s.icon className="h-5 w-5 text-primary" />
                    <CardTitle>{s.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <Badge key={item} variant="secondary" className="hover-scale">
                      {item}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </InteractiveSection>
  );
}
