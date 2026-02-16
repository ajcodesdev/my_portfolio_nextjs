"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

const texts = [
  { text: "This is Albert John Agbo's", highlight: "Albert John Agbo" },
  { text: "Explore Albert John Agbo's", highlight: "Albert John Agbo" },
];


const TypingAnimation: React.FC = () => {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(120);
  const prefersReducedMotion = usePrefersReducedMotion();

  const current = prefersReducedMotion ? texts[0] : texts[loopNum % texts.length];
  const fullText = current.text;

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleTyping = () => {
      if (isDeleting) {
        setText(fullText.substring(0, text.length - 1));
        setTypingSpeed(50);
      } else {
        setText(fullText.substring(0, text.length + 1));
        setTypingSpeed(120);
      }

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, typingSpeed, fullText, prefersReducedMotion]);

  // Highlight logic
  const renderText = () => {
    const highlight = current.highlight;
    const displayText = prefersReducedMotion ? fullText : text;
    if (!highlight || !displayText.includes(highlight)) return displayText;

    const parts = displayText.split(highlight);

    return (
      <>
        {parts[0]}
        <span className="text-red-500 font-semibold">{highlight}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <div className="text-sm sm:text-lg md:text-2xl text-white mb-0 h-6 sm:h-8 self-start">
      <span className="bbh-bogle-regular">{renderText()}</span>
      {!prefersReducedMotion && <span className="animate-pulse">|</span>}
    </div>
  );
};

export default TypingAnimation;
