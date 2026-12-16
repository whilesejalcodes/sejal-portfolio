import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { snapshots } from "../data/snapshots";
import PhotoCard from "../components/PhotoCard";
import PhotoLightbox from "../components/PhotoLightbox";

export default function Snapshots() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const reduceMotion = useReducedMotion();

  const handleClose = () => {
    setSelectedIndex(null);
  };

  const handlePrevious = () => {
    setSelectedIndex((previous) =>
      previous === null
        ? null
        : (previous - 1 + snapshots.length) % snapshots.length,
    );
  };

  const handleNext = () => {
    setSelectedIndex((previous) =>
      previous === null ? null : (previous + 1) % snapshots.length,
    );
  };

  return (
    <main
      className="
        mx-auto max-w-6xl
        px-6 pb-8 pt-12
        sm:px-8
      "
    >
      {/* Page heading */}

      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p
          className="
            mb-2 font-handwritten text-2xl
            text-[var(--accent)] sm:text-3xl
          "
        >
          Life beyond code
        </p>

        <h1
          className="
            font-heading text-5xl font-semibold
            tracking-tight sm:text-6xl
          "
        >
          Through my lens
          <span className="text-[var(--accent)]">.</span>
        </h1>

        <p
          className="
            mt-4 max-w-2xl text-base
            leading-relaxed text-[var(--muted)]
            sm:text-lg
          "
        >
          A collection of little moments, places, and things that made me stop
          and take a picture.
        </p>
      </motion.header>

      {/* Photograph gallery */}

      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          delay: reduceMotion ? 0 : 0.15,
        }}
        className="snapshots-gallery"
        aria-label="Photograph collection"
      >
        {snapshots.map((photo, index) => (
          <PhotoCard
            key={photo.id}
            src={photo.src}
            alt={photo.alt}
            index={index}
            onClick={() => setSelectedIndex(index)}
          />
        ))}
      </motion.section>

      {/* Full-screen photograph viewer */}

      {selectedIndex !== null && snapshots[selectedIndex] && (
        <PhotoLightbox
          src={snapshots[selectedIndex].src}
          alt={snapshots[selectedIndex].alt}
          currentIndex={selectedIndex}
          total={snapshots.length}
          onClose={handleClose}
          onPrevious={handlePrevious}
          onNext={handleNext}
        />
      )}
    </main>
  );
}
