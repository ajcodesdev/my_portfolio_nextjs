"use client";

import Reveal from "@/components/animations/Reveal";
import ClickSpark from "@/components/effects/ClickSpark";
import Threads from "@/components/effects/Threads";
import TypingAnimation from "@/components/effects/TypingAnimation";
import TrueFocus from "@/components/TrueFocus";

const Hero: React.FC = () => {
  return (
    <ClickSpark
      sparkColor="#fff"
      sparkSize={12}
      sparkRadius={20}
      sparkCount={10}
      duration={500}
    >
      <section
        id="home"
        className="flex min-h-screen items-center justify-center relative scroll-mt-5"
      >
        <div
          style={{
            width: "100%",
            height: "80%",
            position: "absolute",
            top: 0,
            left: 0,
            transform: "translateY(-20px)",
          }}
        >
          <Threads amplitude={1.5} distance={0.4} enableMouseInteraction />
        </div>
        <div className="flex flex-col items-center justify-center z-10 px-4">
          <div className="relative text-center">
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0">
              <Reveal variant="fade-down">
                <TypingAnimation />
              </Reveal>
            </div>
            <Reveal variant="fade-up" delay={0.05}>
              <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl bbh-bogle-regular text-white mb-4">
                PORTFOLIO
              </h1>
            </Reveal>
            <Reveal variant="fade-up" delay={0.15}>
              <div className="text-sm [&_.focus-word]:text-sm [&_.focus-word]:font-semibold [&_.corner]:w-2 [&_.corner]:h-2 [&_.corner]:border-2">
                <TrueFocus
                  sentence="Developer Designer"
                  blurAmount={5}
                  borderColor="#fff"
                  glowColor="rgba(255, 255, 255, 0.5)"
                  animationDuration={1.5}
                  pauseBetweenAnimations={1.5}
                />
              </div>
            </Reveal>
          </div>
          <Reveal variant="fade-up" delay={0.1}>
            <div className="scale-75">
            </div>
          </Reveal>
        </div>
      </section>
    </ClickSpark>
  );
};

export default Hero;
