import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  BriefcaseBusiness,
  Trophy,
  GraduationCap,
  Users,
  ArrowUpRight,
  X,
} from "lucide-react";

import { FaLinkedin } from "react-icons/fa6";

import JourneyCard from "../components/JourneyCard";

import {
  experiences,
  achievements,
  mentorships,
  leadership,
} from "../data/journey";

import { socials } from "../data/socials";

export default function Journey() {
  const [certificate, setCertificate] = useState<string | null>(null);

  const [certificateError, setCertificateError] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const reduceMotion = useReducedMotion();

  const openCertificate = (file: string) => {
    setCertificateError(false);
    setCertificate(file);
  };

  useEffect(() => {
    if (certificate && !dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  }, [certificate]);

  const closeCertificate = () => {
    dialogRef.current?.close();
    setCertificate(null);
  };

  return (
    <main
      className="
        mx-auto max-w-6xl
        px-6 pb-16 pt-12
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
          A few milestones along the way
        </p>

        <h1
          className="
            font-heading text-5xl font-semibold
            tracking-tight sm:text-6xl
          "
        >
          My journey
          <span className="text-[var(--accent)]">.</span>
        </h1>

        <p
          className="
            mt-4 max-w-2xl text-base
            leading-relaxed text-[var(--muted)]
            sm:text-lg
          "
        >
          Experiences, little wins, opportunities and the communities that have
          been a part of my journey so far.
        </p>
      </motion.header>

      {/* Experience section */}

      <section className="mb-16">
        <div className="mb-7 flex items-center gap-3">
          <BriefcaseBusiness size={25} className="text-[var(--accent)]" />

          <h2 className="font-heading text-3xl font-semibold">Experience</h2>
        </div>

        {/* Compact vertical timeline */}

        <div
          className="
            relative ml-2 max-w-4xl space-y-4
            border-l-2 border-[var(--border)]
            pl-5 sm:ml-4 sm:pl-9
          "
        >
          {experiences.map((item) => (
            <div key={item.organisation} className="relative">
              <span
                aria-hidden="true"
                className="
                  absolute -left-[29px] top-8
                  h-4 w-4 rounded-full
                  border-4 border-[var(--bg)]
                  bg-[var(--accent)]
                  sm:-left-[45px]
                "
              />

              <JourneyCard
                item={item}
                variant="experience"
                onCertificate={openCertificate}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Honours and achievements */}

      <section className="mb-16">
        <p
          className="
            mb-2 font-handwritten text-2xl
            text-[var(--accent)]
          "
        >
          Little wins worth remembering
        </p>

        <div className="mb-8 flex items-center gap-3">
          <Trophy size={26} className="shrink-0 text-[var(--accent)]" />

          <h2
            className="
              font-heading text-3xl font-semibold
              sm:text-4xl
            "
          >
            Honours & Achievements
          </h2>
        </div>

        <div
          className="
            grid grid-cols-1 gap-6
            sm:grid-cols-2 lg:grid-cols-3
          "
        >
          {achievements.map((item) => (
            <div key={item.organisation} className="relative pt-2">
              {/* Scrapbook tape */}

              <span
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  -top-1 left-1/2 z-10
                  h-6 w-20 -translate-x-1/2
                  -rotate-6 bg-[#D8C5A6]/70
                "
              />

              <JourneyCard
                item={item}
                variant="achievement"
                onCertificate={openCertificate}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Mentorships and scholarships */}

      <section className="mb-16">
        <div className="mb-3 flex items-center gap-3">
          <GraduationCap size={27} className="shrink-0 text-[var(--accent)]" />

          <h2
            className="
              font-heading text-3xl font-semibold
              sm:text-4xl
            "
          >
            Mentorships & Scholarships
          </h2>
        </div>

        <p className="mb-7 text-[var(--muted)]">
          Learning alongside inspiring people and communities.
        </p>

        <div
          className="
            grid grid-cols-1 gap-5
            sm:grid-cols-2
          "
        >
          {mentorships.map((item) => (
            <JourneyCard key={item.organisation} item={item} />
          ))}
        </div>
      </section>

      {/* Leadership and community */}

      <section className="mb-12">
        <div className="mb-3 flex items-center gap-3">
          <Users size={25} className="shrink-0 text-[var(--accent)]" />

          <h2
            className="
              font-heading text-3xl font-semibold
              sm:text-4xl
            "
          >
            Leadership & Community
          </h2>
        </div>

        <p className="mb-7 text-[var(--muted)]">
          A little bit of life beyond lectures and assignments.
        </p>

        <div
          className="
            grid grid-cols-1 gap-5
            sm:grid-cols-2 lg:grid-cols-3
          "
        >
          {leadership.map((item) => (
            <JourneyCard key={item.organisation} item={item} />
          ))}
        </div>
      </section>

      {/* Compact LinkedIn banner */}

      <section
        className="
          flex flex-col gap-5 rounded-3xl
          border border-[var(--border)]
          bg-lavender/20 px-6 py-6
          dark:bg-plum/20
          sm:flex-row sm:items-center
          sm:justify-between
        "
      >
        <div className="flex items-center gap-4">
          <FaLinkedin size={32} className="shrink-0 text-[var(--accent)]" />

          <div>
            <h3 className="font-heading text-xl font-semibold">
              More on LinkedIn
            </h3>

            <p className="mt-1 text-sm text-[var(--muted)]">
              Find more about my professional journey.
            </p>
          </div>
        </div>

        <a
          href={socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex shrink-0 items-center
            justify-center gap-2 rounded-full
            bg-[var(--accent)] px-5 py-3
            text-sm font-semibold text-white
            transition-transform hover:-translate-y-1
            dark:text-charcoal
          "
        >
          View LinkedIn
          <ArrowUpRight size={16} />
        </a>
      </section>

      {/* Certificate viewer */}

      <dialog
        ref={dialogRef}
        onClose={() => setCertificate(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeCertificate();
          }
        }}
        aria-label="Certificate viewer"
        className="
          fixed inset-0 m-auto
          max-h-[90vh] w-[92vw] max-w-4xl
          overflow-auto rounded-3xl
          border border-[var(--border)]
          bg-[var(--card)] p-4
          text-[var(--text)]
          backdrop:bg-black/70
          backdrop:backdrop-blur-sm
          sm:p-6
        "
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-heading text-xl font-semibold">Certificate</h3>

          <button
            type="button"
            onClick={closeCertificate}
            aria-label="Close certificate"
            className="
              rounded-full p-2
              transition-colors hover:bg-lavender/30
            "
          >
            <X size={22} />
          </button>
        </div>

        {certificate && !certificateError ? (
          <img
            src={`${import.meta.env.BASE_URL}images/certificates/${certificate}`}
            alt="Achievement or internship certificate"
            onError={() => setCertificateError(true)}
            className="
              mx-auto max-h-[75vh] w-full
              rounded-xl object-contain
            "
          />
        ) : (
          <p className="py-12 text-center text-[var(--muted)]">
            Certificate is not available yet.
          </p>
        )}
      </dialog>
    </main>
  );
}
