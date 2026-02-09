"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

type SkillCardProps = {
  name: string;
  src: string;
  className?: string;
};

const SkillCard = ({ name, src, className }: SkillCardProps) => {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-md transition-transform duration-300 ease-out hover:scale-[1.03]",
        className,
      )}
    >
      <div className="relative z-10 flex items-center justify-center">
        <Image
          src={src}
          alt={`${name} logo`}
          width={64}
          height={64}
          className="h-12 w-12 object-contain"
        />
      </div>

      <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
        <span className="absolute -inset-4 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-70 translate-x-[-120%] transition-transform duration-700 ease-out group-hover:translate-x-[120%]" />
      </span>
    </div>
  );
};

export default SkillCard;
