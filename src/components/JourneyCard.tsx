import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Building2, CalendarDays, ArrowUpRight } from "lucide-react";

import type { JourneyItem } from "../data/journey";

interface JourneyCardProps {
  item: JourneyItem;
  variant?: "experience" | "achievement" | "compact";
  onCertificate?: (certificate: string) => void;
}

export default function JourneyCard({
  item,
  variant = "compact",
  onCertificate,
}: JourneyCardProps) {
  const [logoError, setLogoError] = useState(false);
  const reduceMotion = useReducedMotion();

  const isAchievement = variant === "achievement";
  const isExperience = variant === "experience";

  // Compact experience cards

  if (isExperience) {
    return (
      <motion.article
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.4 }}
        className="
          flex items-start gap-4
          rounded-2xl border border-[var(--border)]
          bg-[var(--card)] p-4
          transition-shadow duration-300
          hover:shadow-md
          sm:gap-5 sm:p-5
        "
      >
        {/* Organisation logo */}

        <div
          className="
            flex h-12 w-12 shrink-0
            items-center justify-center
            overflow-hidden rounded-xl
            border border-black/5 bg-white p-2
            sm:h-16 sm:w-16
          "
        >
          {!logoError ? (
            <img
              src={`${import.meta.env.BASE_URL}images/organisations/${item.logo}`}
              alt={`${item.organisation} logo`}
              loading="lazy"
              onError={() => setLogoError(true)}
              className="h-full w-full object-contain"
            />
          ) : (
            <Building2 size={24} className="text-plum" />
          )}
        </div>

        {/* Experience content */}

        <div className="min-w-0 flex-1">
          <div
            className="
              flex flex-wrap items-center
              justify-between gap-2
            "
          >
            <h3
              className="
                font-heading text-lg font-semibold
                sm:text-xl
              "
            >
              {item.title}
            </h3>

            {item.upcoming && (
              <span
                className="
                  rounded-full bg-sage
                  px-3 py-1 text-xs
                  font-semibold text-charcoal
                "
              >
                Upcoming
              </span>
            )}
          </div>

          {/* Organisation and date */}

          <div
            className="
              mt-1.5 flex flex-wrap
              items-center gap-x-4 gap-y-1
            "
          >
            <p className="font-medium text-[var(--accent)]">
              {item.organisation}
            </p>

            {item.period && (
              <span
                className="
                  flex items-center gap-1.5
                  text-sm text-[var(--muted)]
                "
              >
                <CalendarDays size={14} className="shrink-0" />
                {item.period}
              </span>
            )}
          </div>

          {/* Description */}

          <p
            className="
              mt-3 text-sm leading-relaxed
              text-[var(--muted)]
            "
          >
            {item.description}
          </p>

          {/* Skills */}

          {item.skills && (
            <div className="mt-3 flex flex-wrap gap-2">
              {item.skills.map((skill) => (
                <span
                  key={skill}
                  className="
                    rounded-full border
                    border-[var(--border)]
                    px-2.5 py-1 text-xs
                  "
                >
                  {skill}
                </span>
              ))}
            </div>
          )}

          {/* Certificate button */}

          {item.certificate && onCertificate && (
            <button
              type="button"
              onClick={() => onCertificate(item.certificate!)}
              className="
                mt-3 inline-flex items-center gap-1.5
                text-sm font-semibold
                text-[var(--accent)] hover:underline
              "
            >
              View certificate
              <ArrowUpRight size={14} />
            </button>
          )}
        </div>
      </motion.article>
    );
  }

  // Achievement, mentorship and leadership cards

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4 }}
      className={`
        relative flex h-full flex-col
        rounded-3xl border border-[var(--border)]
        p-5 transition-all duration-300
        hover:-translate-y-1 hover:shadow-md
        sm:p-6
        ${isAchievement ? "text-charcoal" : "bg-[var(--card)]"}
      `}
      style={isAchievement ? { backgroundColor: item.color } : undefined}
    >
      {/* Organisation logo */}

      <div
        className="
          mb-5 flex h-14 w-14 shrink-0
          items-center justify-center
          overflow-hidden rounded-2xl
          border border-black/5 bg-white p-2.5
        "
      >
        {!logoError ? (
          <img
            src={`${import.meta.env.BASE_URL}images/organisations/${item.logo}`}
            alt={`${item.organisation} logo`}
            loading="lazy"
            onError={() => setLogoError(true)}
            className="h-full w-full object-contain"
          />
        ) : (
          <Building2 size={25} className="text-plum" />
        )}
      </div>

      {/* Upcoming badge */}

      {item.upcoming && (
        <span
          className="
            mb-3 w-fit rounded-full
            bg-sage px-3 py-1
            text-xs font-semibold text-charcoal
          "
        >
          Upcoming
        </span>
      )}

      {/* Role or achievement */}

      <h3
        className={`
          font-heading font-semibold
          ${isAchievement ? "text-3xl" : "text-xl"}
        `}
      >
        {item.title}
      </h3>

      {/* Organisation */}

      <p
        className={`
          mt-2 font-medium
          ${isAchievement ? "text-plum" : "text-[var(--accent)]"}
        `}
      >
        {item.organisation}
      </p>

      {/* Date */}

      {item.period && (
        <div
          className={`
            mt-3 flex items-center gap-2 text-sm
            ${isAchievement ? "text-charcoal/70" : "text-[var(--muted)]"}
          `}
        >
          <CalendarDays size={15} className="shrink-0" />
          {item.period}
        </div>
      )}

      {/* Description */}

      <p
        className={`
          mt-4 text-sm leading-relaxed sm:text-base
          ${isAchievement ? "text-charcoal/80" : "text-[var(--muted)]"}
        `}
      >
        {item.description}
      </p>

      {/* Skills */}

      {item.skills && (
        <div className="mt-5 flex flex-wrap gap-2">
          {item.skills.map((skill) => (
            <span
              key={skill}
              className="
                rounded-full border
                border-[var(--border)]
                px-3 py-1.5 text-xs
              "
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      {/* Certificate button */}

      {item.certificate && onCertificate && (
        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={() => onCertificate(item.certificate!)}
            className={`
              inline-flex items-center gap-1.5
              text-sm font-semibold
              hover:underline
              ${isAchievement ? "text-plum" : "text-[var(--accent)]"}
            `}
          >
            View certificate
            <ArrowUpRight size={15} />
          </button>
        </div>
      )}
    </motion.article>
  );
}
