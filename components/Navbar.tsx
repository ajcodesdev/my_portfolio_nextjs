"use client";

import { useEffect, useState } from "react";
import {
  Home,
  User,
  Sparkles,
  Briefcase,
  Image as ImageIcon,
  Mail,
} from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home", icon: Home },
  { label: "About", href: "#about", icon: User },
  { label: "Skills", href: "#skills", icon: Sparkles },
  { label: "Projects", href: "#projects", icon: Briefcase },
  { label: "Gallery", href: "#gallery", icon: ImageIcon },
  { label: "Contact", href: "#contact", icon: Mail },
];

const Navbar: React.FC = () => {
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash;
    if (hash) setActiveHref(hash);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          setActiveHref(`#${visible.target.id}`);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0.2, 0.4, 0.6, 0.8],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveHref(href);
    }
  };

  return (
    <nav
      className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 md:block"
      aria-label="Primary"
    >
      <div className="relative flex flex-col items-center gap-5">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = activeHref === link.href;
          return (
            <a
              key={link.href}
              href={link.href}
              aria-label={link.label}
              aria-current={isActive ? "page" : undefined}
              onClick={(event) => handleClick(event, link.href)}
              className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                isActive
                  ? "text-white shadow-[0_0_16px_rgba(255,255,255,0.45)]"
                  : "text-white/55 hover:text-white hover:scale-105"
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={1.6} />
            </a>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
