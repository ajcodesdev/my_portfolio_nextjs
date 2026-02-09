"use client";

import Reveal from "@/components/animations/Reveal";
import ClickSpark from "@/components/effects/ClickSpark";
import Threads from "@/components/effects/Threads";
import TrueFocus from "@/components/effects/TrueFocus";
import TypingAnimation from "@/components/effects/TypingAnimation";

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
            height: "100%",
            position: "absolute",
            top: 0,
            left: 0,
            transform: "translateY(-20px)",
          }}
        >
          <Threads amplitude={1.5} distance={0.4} enableMouseInteraction />
        </div>
        <div className="flex flex-col items-center justify-center z-10">
          <Reveal variant="fade-down">
            <TypingAnimation />
          </Reveal>
          <Reveal variant="fade-up" delay={0.05}>
            <h1 className="text-9xl bbh-bogle-regular text-white mb-4">
              PORTFOLIO
            </h1>
          </Reveal>
          <Reveal variant="fade-up" delay={0.1}>
            <div className="scale-75">
              <TrueFocus
                sentence="Developer Designer"
                manualMode={false}
                blurAmount={5}
                borderColor="#ffffff"
                animationDuration={0.5}
                pauseBetweenAnimations={1}
              />
            </div>
          </Reveal>
        </div>
      </section>
    </ClickSpark>
  );
};

export default Hero;
