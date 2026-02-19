import Reveal from "@/components/Reveal";
import InteractiveSection from "@/components/InteractiveSection";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Trophy, Code2, Codepen, MapPin } from "lucide-react";

export default function Social() {
  const links = [
    { label: "GitHub", href: "https://github.com/Gopinath5668", icon: Github },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/gopinath-gatakala-003852166", icon: Linkedin },
    { label: "HackerRank", href: "https://www.hackerrank.com/profile/gopinathgatakala", icon: Trophy },
    { label: "LeetCode", href: "https://leetcode.com", icon: Code2 },
    { label: "CodePen", href: "https://codepen.io/", icon: Codepen },
    { label: "Gmail", href: "mailto:gopinathgatakala@gmail.com", icon: Mail },
  ];

  return (
    <InteractiveSection id="social" ariaLabel="Social media and contact" className="scroll-mt-24">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="font-display text-3xl md:text-4xl">Social Media</h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-3 text-muted-foreground flex items-center gap-2"><MapPin className="h-4 w-4" /> Bengaluru, India</p>
        </Reveal>
        <div className="mt-6 flex flex-wrap gap-3">
          {links.map((l) => (
            <Button key={l.label} asChild variant="outline" className="hover-scale">
              <a href={l.href} target="_blank" rel="noreferrer" aria-label={`${l.label} profile`}>
                <l.icon className="h-4 w-4" /> {l.label}
              </a>
            </Button>
          ))}
        </div>
      </div>
    </InteractiveSection>
  );
}
