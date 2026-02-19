import Reveal from "@/components/Reveal";
import { Card, CardContent } from "@/components/ui/card";
import InteractiveSection from "@/components/InteractiveSection";

const education = [
  {
    school: "Sri Venkateshwara Engineering College, Tirupati",
    degree: "B.Tech in Information Technology",
    period: "2021 — 2025",
    details: "Completed 8 semesters with an overall academic score of ~70%.",
  },
];

export default function Education() {
  return (
    <InteractiveSection id="education" ariaLabel="Education" className="scroll-mt-24">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="font-display text-3xl md:text-4xl">Education</h2>
        </Reveal>
        <div className="mt-8 space-y-6">
          {education.map((e, i) => (
            <Reveal key={e.school} delay={i * 80}>
              <Card className="relative border border-border/60 bg-card/60 backdrop-blur supports-[backdrop-filter]:bg-card/40">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold">{e.school}</h3>
                      <p className="text-muted-foreground">{e.degree}</p>
                    </div>
                    <p className="mt-2 sm:mt-0 text-sm text-muted-foreground">{e.period}</p>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{e.details}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </InteractiveSection>
  );
}
