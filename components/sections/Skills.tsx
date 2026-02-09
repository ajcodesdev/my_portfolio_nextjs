"use client";

import Reveal from "@/components/animations/Reveal";
import SkillCard from "@/components/ui/skill-card";

const skillGroups = [
  {
    title: "Design",
    items: [
      {
        label: "Figma",
        src: "/images/figma.png",
      },
    ],
  },
  {
    title: "Frontend",
    items: [
      {
        label: "Next.js",
        src: "/images/nextjs.png",
      },
      {
        label: "React",
        src: "/images/react.png",
      },
      {
        label: "Vue",
        src: "/images/vue.png",
      },
    ],
  },
  {
    title: "Backend & DevOps",
    items: [
      {
        label: "Laravel",
        src: "/images/laravel.png",
      },
      {
        label: "Docker",
        src: "/images/docker.png",
      },
    ],
  },
];

const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="min-h-screen flex items-center justify-center px-4 py-5 scroll-mt-5"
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.title}
              variant="scale"
              delay={0.15 + index * 0.12}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white">
                  {group.title}
                </h3>
                <span className="text-xs text-white/40">
                  {group.items.length} items
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {group.items.map((item) => (
                  <SkillCard
                    key={item.label}
                    name={item.label}
                    src={item.src}
                  />
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
