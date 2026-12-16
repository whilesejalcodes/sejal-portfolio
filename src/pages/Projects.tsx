import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <main
      className="
        mx-auto w-full max-w-6xl
        px-6 pb-20
        pt-8 sm:pt-10 lg:pt-12
      "
    >
      {/* Page heading */}

      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 sm:mb-10"
      >
        <p
          className="
            mb-3 font-handwritten text-2xl
            text-[var(--accent)]
          "
        >
          A few things I've built
        </p>

        <h1
          className="
            font-heading text-5xl font-semibold
            tracking-tight sm:text-6xl
          "
        >
          Projects
          <span className="text-[var(--accent)]">.</span>
        </h1>

        <p
          className="
            mt-5 max-w-2xl text-lg
            leading-relaxed text-[var(--muted)]
          "
        >
          Some of the projects I've enjoyed working on, from software and AI to
          electronics.
        </p>
      </motion.header>

      {/* Project grid */}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* GitHub section */}

      {/* GitHub section */}

      <section
        className="
    mt-10 flex flex-col gap-5
    rounded-2xl border border-[var(--border)]
    bg-lavender/20 px-6 py-5
    dark:bg-plum/20
    sm:flex-row sm:items-center
    sm:justify-between sm:px-8
  "
      >
        <div className="flex items-center gap-4">
          <div
            className="
        flex h-12 w-12 shrink-0
        items-center justify-center
        rounded-xl bg-lavender/50
        text-[var(--accent)]
        dark:bg-plum/50
      "
          >
            <FaGithub size={26} />
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold sm:text-2xl">
              More on GitHub
            </h2>

            <p className="mt-1 text-sm text-[var(--muted)]">
              Find my other projects and repositories.
            </p>
          </div>
        </div>

        <a
          href="https://github.com/whilesejalcodes?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="
      inline-flex shrink-0 items-center
      justify-center gap-2 rounded-full
      bg-[var(--accent)] px-5 py-3
      text-sm font-semibold text-white
      transition-transform hover:-translate-y-0.5
      dark:text-charcoal
    "
        >
          Explore my GitHub
          <ArrowUpRight size={16} />
        </a>
      </section>
    </main>
  );
}
