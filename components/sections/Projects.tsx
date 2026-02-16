"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Reveal from "@/components/animations/Reveal";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  image: string;
  link: string;
}

const projects: Project[] = [];

const Projects: React.FC = () => {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center px-4 py-20 scroll-mt-5"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal variant="fade-up">
          <h2 className="text-3xl md:text-5xl bbh-bogle-regular text-white mb-4 text-center">
            Recent Projects
          </h2>
        </Reveal>

        <Reveal variant="fade-up" delay={0.1}>
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            <button className="px-4 py-2 border border-white/40 text-white text-sm font-semibold rounded-full hover:bg-white/10 transition-colors">
              Digital & UI/UX
            </button>
            <button className="px-4 py-2 border border-white/40 text-white text-sm font-semibold rounded-full hover:bg-white/10 transition-colors">
              Branding & Identity
            </button>
            <button className="px-4 py-2 border border-white/40 text-white text-sm font-semibold rounded-full hover:bg-white/10 transition-colors">
              Marketing & Advertising
            </button>
          </div>
        </Reveal>

        {projects.length === 0 ? (
          <Reveal variant="fade-up" delay={0.2}>
            <div className="text-center text-white/70 text-xl">
              No Projects Yet
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Reveal
                key={project.id}
                variant="fade-up"
                delay={0.15 + index * 0.12}
                className="group"
                style={{ perspective: "1000px" }}
              >
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? { y: 0 }
                      : {
                          y: [0, -10, 0],
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 3 + index * 0.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.3,
                        }
                  }
                  className="relative h-80 w-full max-w-72 mx-auto cursor-pointer"
                  onClick={() =>
                    setFlippedCard(
                      flippedCard === project.id ? null : project.id
                    )
                  }
                >
                  <motion.div
                    animate={{
                      rotateY: flippedCard === project.id ? 180 : 0,
                    }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    style={{ transformStyle: "preserve-3d" }}
                    className="relative w-full h-full"
                  >
                    <div
                      className="absolute inset-0 backface-hidden"
                      style={{ backfaceVisibility: "hidden" }}
                    >
                      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden h-full hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-2xl">
                        <div className="relative h-48 overflow-hidden">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        </div>
                        <div className="p-4">
                          <h3 className="text-lg font-bold text-white text-center">
                            {project.title}
                          </h3>
                          <p className="text-white/50 text-xs text-center mt-2">
                            Click to flip
                          </p>
                        </div>
                      </div>
                    </div>

                    <div
                      className="absolute inset-0 backface-hidden"
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                      }}
                    >
                      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 h-full flex flex-col justify-center items-center shadow-2xl">
                        <h3 className="text-xl font-bold text-white mb-4 text-center">
                          {project.title}
                        </h3>
                        <p className="text-white/70 text-sm mb-4 text-center line-clamp-3">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-1 text-xs bg-white/20 text-white/80 rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <button className="mt-4 px-4 py-2 bg-white text-black text-sm font-semibold rounded-full hover:bg-white/90 transition-colors">
                          View Project
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
