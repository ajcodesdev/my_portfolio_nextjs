"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "@/components/animations/Reveal";
import SkillCard from "@/components/ui/skill-card";

const filters = ["All", "Frontend", "Backend"] as const;
type SkillFilter = (typeof filters)[number];

const skills = [
  { label: "Figma", src: "https://cdn.simpleicons.org/figma/white", category: "All" },
  { label: "Next.js", src: "https://cdn.simpleicons.org/nextdotjs/white", category: "Frontend" },
  { label: "React", src: "https://cdn.simpleicons.org/react/white", category: "Frontend" },
  { label: "Vue", src: "https://cdn.simpleicons.org/vuedotjs/white", category: "Frontend" },
  { label: "Node.js", src: "https://cdn.simpleicons.org/nodedotjs/white", category: "Backend" },
  { label: "Laravel", src: "https://cdn.simpleicons.org/laravel/white", category: "Backend" },
  { label: "PHP", src: "https://cdn.simpleicons.org/php/white", category: "Backend" },
  { label: "Docker", src: "https://cdn.simpleicons.org/docker/white", category: "Backend" },
];

const Skills: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>("All");
  const filteredSkills = useMemo(() => {
    if (activeFilter === "All") return skills;
    return skills.filter((skill) => skill.category === activeFilter);
  }, [activeFilter]);

  const columns = 4;
  const bottomRowStartIndex =
    activeFilter === "All"
      ? Math.floor((filteredSkills.length - 1) / columns) * columns
      : Number.POSITIVE_INFINITY;

  return (
    <section
      id="skills"
      className="min-h-screen flex items-start justify-center px-4 pt-20 pb-12 scroll-mt-5"
    >
      <div className="max-w-6xl mx-auto w-full">
        <Reveal variant="fade-up">
          <h2 className="text-5xl bbh-bogle-regular text-white mb-4 text-center">
            Skills
          </h2>
        </Reveal>

        <Reveal variant="fade-up" delay={0.1}>
          <p className="text-white/60 text-center mb-12 text-lg">
            A compact view of the tools and disciplines I work with every day.
          </p>
        </Reveal>

        <Reveal variant="fade-up" delay={0.15}>
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-5 py-2 text-xs uppercase tracking-[0.22em] transition-all ${
                  activeFilter === filter
                    ? "text-white border border-white/60 shadow-[0_0_14px_rgba(255,255,255,0.25)]"
                    : "text-white/60 border border-white/15 hover:text-white hover:border-white/40"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal variant="scale" delay={0.2}>
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, delay: index * 0.03 }}
                >
                  <SkillCard
                    name={item.label}
                    src={item.src}
                    className={
                      activeFilter === "All" && index >= bottomRowStartIndex
                        ? "translate-y-3"
                        : undefined
                    }
                    labelPosition="bottom"
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;
