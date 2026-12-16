import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { Mail, ArrowUpRight, Copy, Check, Send } from "lucide-react";

import { FaGithub, FaLinkedin, FaXTwitter, FaMedium } from "react-icons/fa6";

import { socials } from "../data/socials";

const socialCards = [
  {
    name: "LinkedIn",
    description: "Connect with me professionally.",
    username: "sejalthakur24",
    url: socials.linkedin,
    icon: FaLinkedin,
    color: "bg-lavender/50 dark:bg-lavender/10",
  },
  {
    name: "GitHub",
    description: "Explore what I've been building.",
    username: "whilesejalcodes",
    url: socials.github,
    icon: FaGithub,
    color: "bg-sage/60 dark:bg-sage/10",
  },
  {
    name: "Twitter / X",
    description: "Thoughts, tech, and everything in between.",
    username: "@sejnotfound",
    url: socials.twitter,
    icon: FaXTwitter,
    color: "bg-rose/40 dark:bg-rose/10",
  },
  {
    name: "Medium",
    description: "Notes, learnings and future articles.",
    username: "@sejal.thakur0124",
    url: socials.medium,
    icon: FaMedium,
    color: "bg-[#f5e8bd]/60 dark:bg-[#f5e8bd]/10",
  },
];

export default function Contact() {
  const reduceMotion = useReducedMotion();

  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socials.email);

      setCopyError(false);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopyError(true);
    }
  };

  return (
    <main
      className="
        mx-auto max-w-6xl
        px-6 pb-12 pt-12
        sm:px-8
      "
    >
      {/* Page heading */}

      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <p
          className="
            mb-2 font-handwritten text-2xl
            text-[var(--accent)] sm:text-3xl
          "
        >
          Good things start with a hello
        </p>

        <h1
          className="
            font-heading text-5xl font-semibold
            tracking-tight sm:text-6xl
          "
        >
          Let's connect
          <span className="text-[var(--accent)]">.</span>
        </h1>

        <p
          className="
            mt-4 max-w-2xl text-base
            leading-relaxed text-[var(--muted)]
            sm:text-lg
          "
        >
          Whether it's about technology, an interesting project, an opportunity,
          or just a friendly hello, I'd love to hear from you!
        </p>
      </motion.header>

      {/* Compact email card */}

      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          delay: reduceMotion ? 0 : 0.1,
        }}
        className="
          rounded-2xl border border-[var(--border)]
          bg-lavender/40 p-5
          dark:bg-plum/25 sm:p-6
        "
      >
        <div
          className="
            flex flex-col gap-5
            lg:flex-row lg:items-center
            lg:justify-between
          "
        >
          {/* Email information */}

          <div className="flex min-w-0 items-center gap-4">
            <div
              className="
                flex h-12 w-12 shrink-0
                items-center justify-center
                rounded-xl bg-[var(--surface)]
                text-[var(--accent)]
              "
            >
              <Mail size={23} strokeWidth={1.7} />
            </div>

            <div className="min-w-0">
              <h2 className="font-heading text-2xl font-semibold">
                Drop me an email
              </h2>

              <p
                className="
                  mt-1 break-all text-sm
                  text-[var(--muted)] sm:text-base
                "
              >
                {socials.email}
              </p>
            </div>
          </div>

          {/* Email buttons */}

          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={`mailto:${socials.email}`}
              className="
                inline-flex items-center gap-2
                rounded-full bg-[var(--accent)]
                px-5 py-2.5 text-sm font-semibold
                text-white transition-transform
                hover:-translate-y-0.5
                dark:text-charcoal
              "
            >
              <Send size={15} />
              Send email
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="
                inline-flex items-center gap-2
                rounded-full border
                border-[var(--border)]
                bg-[var(--surface)]
                px-5 py-2.5 text-sm font-medium
                transition-colors
                hover:bg-lavender/30
              "
            >
              {copied ? (
                <>
                  <Check size={15} />
                  Copied!
                </>
              ) : (
                <>
                  <Copy size={15} />
                  Copy email
                </>
              )}
            </button>
          </div>
        </div>

        <span className="sr-only" role="status">
          {copied ? "Email address copied." : ""}
        </span>

        {copyError && (
          <p role="status" className="mt-3 text-sm text-[var(--muted)]">
            Couldn't copy automatically. Please copy the email address manually.
          </p>
        )}
      </motion.section>

      {/* Social media section */}

      <section className="mt-8">
        <motion.h2
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: reduceMotion ? 0 : 0.2,
          }}
          className="mb-5 font-heading text-3xl font-semibold"
        >
          Find me elsewhere
        </motion.h2>

        <div
          className="
            grid grid-cols-1 gap-4
            sm:grid-cols-2 lg:grid-cols-4
          "
        >
          {socialCards.map((social, index) => {
            const Icon = social.icon;

            return (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: reduceMotion ? 0 : 0.25 + index * 0.08,
                }}
                className={`
                  group relative flex min-w-0 flex-col
                  rounded-2xl border border-[var(--border)]
                  p-4 transition-shadow
                  hover:shadow-md sm:p-5
                  ${social.color}
                `}
              >
                {/* Icon and external link arrow */}

                <div className="flex items-center justify-between">
                  <div
                    className="
                      flex h-10 w-10
                      items-center justify-center
                      rounded-xl bg-[var(--surface)]
                      text-[var(--foreground)]
                    "
                  >
                    <Icon size={20} />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="
                      text-[var(--accent)]
                      transition-transform
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                    "
                  />
                </div>

                {/* Platform information */}

                <h3
                  className="
                    mt-4 font-heading
                    text-xl font-semibold
                  "
                >
                  {social.name}
                </h3>

                <p
                  className="
                    mt-1 break-words text-sm
                    font-medium text-[var(--accent)]
                  "
                >
                  {social.username}
                </p>

                <p
                  className="
                    mt-2 text-sm leading-relaxed
                    text-[var(--muted)]
                  "
                >
                  {social.description}
                </p>
              </motion.a>
            );
          })}
        </div>
      </section>
    </main>
  );
}
