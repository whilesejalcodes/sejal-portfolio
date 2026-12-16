import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { ArrowUpRight, Trophy, FolderCode } from "lucide-react";

import { FaGithub } from "react-icons/fa6";

import type { Project } from "../data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const [imageError, setImageError] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.25 }}
      className="
        flex h-full flex-col overflow-hidden
        rounded-[2rem] border border-[var(--border)]
        bg-white dark:bg-white/5
      "
    >
      {/* Project image */}

      <div
        className="relative aspect-video overflow-hidden"
        style={{ backgroundColor: project.accent }}
      >
        {!imageError ? (
          <img
            src={`${import.meta.env.BASE_URL}${project.image}`}
            alt={`${project.title} preview`}
            loading="lazy"
            onError={() => setImageError(true)}
            className="
              h-full w-full object-cover
              transition-transform duration-500
              motion-safe:hover:scale-105
            "
          />
        ) : (
          <div
            className="
              flex h-full flex-col items-center
              justify-center gap-3 p-6
              text-center text-plum
            "
          >
            <FolderCode size={42} strokeWidth={1.4} />

            <span className="font-heading text-2xl">{project.title}</span>
          </div>
        )}
      </div>

      {/* Project information */}

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p
          className="
            mb-3 text-sm font-medium
            text-[var(--accent)]
          "
        >
          {project.category}
        </p>

        <h2 className="font-heading text-2xl font-semibold sm:text-3xl">
          {project.title}
        </h2>

        <p
          className="
            mt-4 leading-relaxed
            text-[var(--muted)]
          "
        >
          {project.description}
        </p>

        {/* Achievement */}

        {project.achievement && (
          <div
            className="
              mt-5 flex items-center gap-2
              rounded-xl bg-lavender/40
              px-4 py-3 text-sm text-plum
              dark:bg-plum/40 dark:text-lavender
            "
          >
            <Trophy size={18} className="shrink-0" />

            {project.achievement}
          </div>
        )}

        {/* Technologies */}

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="
                rounded-full border
                border-[var(--border)]
                px-3 py-1.5 text-xs
                sm:text-sm
              "
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Project links */}

        {(project.github || project.demo) && (
          <div className="mt-auto pt-7">
            <div
              className="
                flex flex-wrap items-center gap-5
                border-t border-[var(--border)]
                pt-5
              "
            >
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center gap-2
                    text-sm font-medium
                    hover:text-[var(--accent)]
                  "
                >
                  <FaGithub size={18} />
                  Source code
                  <ArrowUpRight size={15} />
                </a>
              )}

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center gap-2
                    text-sm font-medium
                    text-[var(--accent)]
                  "
                >
                  Live demo
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </motion.article>
  );
}
