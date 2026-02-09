import AboutMe from "@/components/sections/AboutMe";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Gallery from "@/components/sections/Gallery";

export default function Home() {
  return (
    <div className="bg-background font-sans relative">
      <Hero />
      <AboutMe />
      <Skills />
      <Projects />
      <Gallery />
      <Contact />
    </div>
  );
}
