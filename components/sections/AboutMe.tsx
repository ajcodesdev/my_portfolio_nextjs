"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import Reveal from "@/components/animations/Reveal";
import { CometCard } from "@/components/ui/comet-card";
import TypingText from "@/components/effects/TypingText";

const ABOUT_TEXT =
  "Hello! I'm Albert John Agbo, a creative UI/UX Designer and Developer passionate about crafting exceptional digital experiences. I blend thoughtful design, modern web technologies, and interactive storytelling to create engaging and user-focused solutions.";

const AboutMe: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.3, once: false });
  const [typingKey, setTypingKey] = useState(0);

  useEffect(() => {
    if (isInView) {
      setTypingKey((prev) => prev + 1);
    }
  }, [isInView]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-4 py-5 scroll-mt-5"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2">
            <Reveal variant="fade-up">
              <h2 className="text-5xl bbh-bogle-regular text-white mb-8 text-center lg:text-left">
                About Me
              </h2>
            </Reveal>

            <Reveal variant="fade-up" delay={0.1}>
              <div className="text-xl text-white/90 leading-relaxed text-left min-h-[120px]">
                {isInView && (
                  <TypingText key={typingKey} text={ABOUT_TEXT} speed={30} />
                )}
              </div>
            </Reveal>

            <Reveal variant="fade-up" delay={0.2}>
              <div className="mt-8 space-y-4 relative">
                <h3 className="text-2xl font-bold text-white mb-4 bbh-bogle-regular">
                  Education
                </h3>

                <div className="relative pl-6 border-l border-white/20">
                  <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-orange-500"></span>

                  <p className="text-white font-semibold">
                    Bachelor of Science in Computer Science
                  </p>
                  <p className="text-white/70 text-sm">
                    Caraga State University - Main Campus
                  </p>
                  <p className="text-white/50 text-xs">2020 â€“ 2024</p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal
            variant="scale"
            delay={0.15}
            className="lg:col-span-1 h-full min-h-[400px] w-full flex items-center justify-center lg:ml-20"
          >
            <CometCard className="w-80 h-96">
              <div className="w-full h-full rounded-2xl overflow-hidden">
                <img
                  src="/images/card.png"
                  alt="Card"
                  className="w-full h-full object-cover"
                />
              </div>
            </CometCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
