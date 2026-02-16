"use client";

import { cn } from "@/lib/utils";

type SkillCardProps = {
  name: string;
  src: string;
  className?: string;
  labelPosition?: "top" | "bottom";
};

const SkillCard = ({
  name,
  src,
  className,
  labelPosition = "bottom",
}: SkillCardProps) => {
  const labelPositionClass =
    labelPosition === "top" ? "-top-6" : "-bottom-6";

  return (
    <div
      className={cn(
        "group relative flex items-center justify-center overflow-visible",
        className,
      )}
    >
      <img
        src={src}
        alt={`${name} logo`}
        className="h-20 w-20 object-contain transition-transform duration-200 ease-out will-change-transform group-hover:scale-105"
      />
      <span
        className={cn(
          "pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[0.6rem] uppercase tracking-[0.18em] text-white/70 opacity-0 transition-opacity duration-200 group-hover:opacity-100",
          labelPositionClass,
        )}
      >
        {name}
      </span>
    </div>
  );
};

export default SkillCard;
