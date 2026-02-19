import Reveal from "@/components/Reveal";
import InteractiveSection from "@/components/InteractiveSection";

export default function About() {
  return (
    <InteractiveSection id="about" ariaLabel="About me" className="scroll-mt-24">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="font-display text-3xl md:text-4xl">About Me</h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
            I’m a highly motivated IT student with a solid foundation in programming and a strong interest in MERN stack development. I’m seeking a challenging opportunity to apply my technical skills in a real-world setting while learning from industry experts. Passionate about building scalable web applications, I aim to contribute to innovative solutions that streamline processes and drive impactful results. With a commitment to continuous learning, clean code, and problem-solving, I’m eager to learn and contribute to impactful tech teams.
          </p>
        </Reveal>
      </div>
    </InteractiveSection>
  );
}
