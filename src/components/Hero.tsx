import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  Sparkles,
  MoveDownLeft,
} from "lucide-react";

import { FaGithub, FaLinkedin, FaXTwitter, FaMedium } from "react-icons/fa6";

import { socials } from "../data/socials";

export default function Hero() {
  const [imageError, setImageError] = useState(false);
  const reduceMotion = useReducedMotion();

  const socialLinks = [
    {
      name: "GitHub",
      url: socials.github,
      icon: FaGithub,
    },
    {
      name: "LinkedIn",
      url: socials.linkedin,
      icon: FaLinkedin,
    },
    {
      name: "Twitter / X",
      url: socials.twitter,
      icon: FaXTwitter,
    },
    {
      name: "Medium",
      url: socials.medium,
      icon: FaMedium,
    },
    {
      name: "Email",
      url: socials.email ? `mailto:${socials.email}` : "",
      icon: Mail,
    },
  ];

  return (
    <section
      className="
        mx-auto grid min-h-[75vh]
        max-w-6xl items-center
        gap-12 px-6 py-16
        lg:grid-cols-[1.15fr_0.85fr]
        lg:gap-16 lg:py-16
      "
    >
      {/* Left side: Introduction */}

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="mb-3 font-handwritten text-3xl text-[var(--accent)]">
          Hey, I'm
        </p>

        <h1
          className="
            font-heading text-5xl
            font-semibold leading-[1.05]
            tracking-tight
            sm:text-6xl lg:text-7xl
          "
        >
          Sejal
          <br />
          Thakur
          <span className="text-[var(--accent)]">.</span>
        </h1>

        {/* Current role */}

        <div
          className="
            mt-5 inline-flex flex-wrap
            items-center gap-2 rounded-full
            bg-lavender/50 px-4 py-2
            text-sm font-medium text-plum
            dark:bg-plum/50 dark:text-lavender
          "
        >
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          Incoming SWE Intern @ Visa
        </div>

        {/* Introduction */}

        <p
          className="
            mt-5 max-w-lg text-base
            leading-relaxed text-[var(--muted)]
            sm:text-lg
          "
        >
          I'm a third-year engineering student at IGDTUW. I like building
          things, figuring out how they work, and asking a few too many
          questions along the way.
        </p>

        {/* CTA buttons */}

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/projects"
            className="
              inline-flex items-center gap-2
              rounded-full bg-[var(--accent)]
              px-6 py-3 text-sm font-semibold
              text-white transition-transform
              hover:-translate-y-1
              dark:text-charcoal
            "
          >
            Explore my work
            <ArrowUpRight size={17} />
          </Link>

          <Link
            to="/about"
            className="
              inline-flex items-center gap-2
              rounded-full border
              border-[var(--border)]
              px-6 py-3 text-sm font-semibold
              transition-colors hover:bg-lavender/20
            "
          >
            More about me
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Social links */}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {socialLinks
            .filter((social) => social.url)
            .map(({ name, url, icon: Icon }) => (
              <a
                key={name}
                href={url}
                target={name === "Email" ? undefined : "_blank"}
                rel={name === "Email" ? undefined : "noopener noreferrer"}
                aria-label={name}
                title={name}
                className="
                  rounded-full border
                  border-[var(--border)]
                  p-3 text-[var(--muted)]
                  transition-all
                  hover:-translate-y-1
                  hover:bg-lavender/30
                  hover:text-[var(--accent)]
                "
              >
                <Icon size={19} className="shrink-0" />
              </a>
            ))}
        </div>
      </motion.div>

      {/* Right side: Photograph */}

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: reduceMotion ? 0 : 0.2 }}
        className="relative mx-auto mt-6 w-full max-w-[360px] lg:mt-0"
      >
        {/* Handwritten annotation */}

        {/* Handwritten annotation */}

        <div
          aria-hidden="true"
          className="
            absolute -top-7 right-12 z-10
            flex rotate-6 items-center gap-1
            font-handwritten text-2xl
            text-[var(--accent)]
          "
        >
          that's me!
          <MoveDownLeft size={26} strokeWidth={1.5} />
        </div>

        {/* Photograph background */}

        <div
          className="
            relative aspect-[4/5] overflow-hidden
            rounded-t-[45%] rounded-b-[2.5rem]
            bg-[var(--hero-background)]
          "
        >
          {!imageError ? (
            <img
              src={`${import.meta.env.BASE_URL}images/sejal.webp`}
              alt="Sejal Thakur"
              onError={() => setImageError(true)}
              className="
                absolute inset-0 h-full w-full
                object-cover object-bottom
              "
            />
          ) : (
            <div
              className="
                flex h-full flex-col
                items-center justify-center gap-3
                text-plum dark:text-lavender
              "
            >
              <span className="font-heading text-8xl">S.</span>

              <span className="font-handwritten text-2xl">photo goes here</span>
            </div>
          )}
        </div>

        {/* Decorative sparkles */}

        <Sparkles
          aria-hidden="true"
          size={36}
          strokeWidth={1.3}
          className="
            absolute -left-4 top-12
            text-[var(--accent)]
          "
        />

        <Sparkles
          aria-hidden="true"
          size={26}
          strokeWidth={1.3}
          className="
            absolute -right-3 bottom-14
            text-[var(--accent)]
          "
        />

        {/* Small decorative label */}

        <div
          className="
            absolute -bottom-4 left-4
            -rotate-3 rounded-lg
            bg-sage px-4 py-2.5
            font-handwritten text-xl
            text-charcoal shadow-sm
          "
        >
          Delhi NCR, India
        </div>
      </motion.div>
    </section>
  );
}
