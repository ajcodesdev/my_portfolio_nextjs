"use client";

import Reveal from "@/components/animations/Reveal";
import ChromaGrid, { ChromaItem } from "@/components/ChromaGrid";

const galleryItems: ChromaItem[] = [
  {
    image: "/gallery/image1.jpg",
    title: "Gallery One",
    subtitle: "Visual Study",
    borderColor: "#F59E0B",
    gradient: "linear-gradient(160deg, #F59E0B, #000)",
  },
  {
    image: "/gallery/image2.jpg",
    title: "Gallery Two",
    subtitle: "Light & Form",
    borderColor: "#22C55E",
    gradient: "linear-gradient(200deg, #22C55E, #000)",
  },
  {
    image: "/gallery/image3.jpg",
    title: "Gallery Three",
    subtitle: "Composition",
    borderColor: "#38BDF8",
    gradient: "linear-gradient(140deg, #38BDF8, #000)",
  },
];

const Gallery: React.FC = () => {

  return (
    <section
      id="gallery"
      className="min-h-screen flex items-center justify-center px-4 py-20 scroll-mt-5"
    >
      <div className="max-w-6xl mx-auto w-full">
        <Reveal variant="fade-up">
          <h2 className="text-3xl md:text-5xl bbh-bogle-regular text-white mb-4 text-center">
            Gallery
          </h2>
        </Reveal>

        <Reveal variant="fade-up" delay={0.1}>
          <p className="text-white/60 text-center mb-12 text-lg">
            A curated set of visuals from the latest work.
          </p>
        </Reveal>

        <Reveal variant="fade-up" delay={0.2}>
          <div className="hidden md:block">
            <ChromaGrid items={galleryItems} columns={3} rows={2} />
          </div>
          <div className="md:hidden">
            <ChromaGrid items={galleryItems} columns={1} rows={3} />
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Gallery;
