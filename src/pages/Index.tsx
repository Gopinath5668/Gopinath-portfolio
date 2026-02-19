import NavBar from "@/components/NavBar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import Social from "@/components/sections/Social";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Gopinath Gatakala — Portfolio | Full-Stack MERN Developer";
    const existing = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    const href = window.location.href;
    if (existing) existing.href = href; else {
      const l = document.createElement('link');
      l.rel = 'canonical'; l.href = href; document.head.appendChild(l);
    }

    // Meta description for SEO
    const desc = 'Portfolio of Gopinath Gatakala, full-stack MERN developer fresher. Passionate about scalable web apps, clean code, and continuous learning.';
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta); }
    meta.content = desc;

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Gopinath Gatakala',
      jobTitle: 'Full-Stack Web Developer',
      url: window.location.origin,
      sameAs: [
        'https://github.com/Gopinath5668',
        'https://www.linkedin.com/in/gopinath-gatakala-003852166',
        'https://www.hackerrank.com/profile/gopinathgatakala',
        'https://leetcode.com',
        'https://codepen.io/',
        'mailto:gopinathgatakala@gmail.com'
      ]
    } as const;
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(jsonLd);
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, []);

  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Social />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Index;
