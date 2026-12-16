import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "motion/react";

const currentYear = new Date().getFullYear();

export default function Footer() {
  const reduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  return (
    <footer className="mx-auto w-full max-w-6xl px-6 sm:px-8">
      <div
        className="
          flex flex-col items-center justify-between
          gap-4 border-t border-[var(--border)]
          py-6
          sm:flex-row
        "
      >
        {/* Signature */}

        <Link
          to="/"
          className="
            font-handwritten text-3xl
            font-semibold text-[var(--accent)]
            transition-opacity hover:opacity-70
          "
        >
          sejal.
        </Link>

        {/* Copyright */}

        <p className="text-center text-sm text-[var(--muted)]">
          © {currentYear} Sejal Thakur. All rights reserved.
        </p>

        {/* Back to top */}

        <button
          type="button"
          onClick={scrollToTop}
          className="
            group inline-flex cursor-pointer
            items-center gap-2
            text-sm text-[var(--muted)]
            transition-colors
            hover:text-[var(--accent)]
          "
        >
          Back to top
          <ArrowUp
            size={16}
            className="
              transition-transform
              group-hover:-translate-y-1
              motion-reduce:transform-none
            "
          />
        </button>
      </div>
    </footer>
  );
}
