import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "../context/useTheme";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Journey", path: "/journey" },
  { name: "Snapshots", path: "/snapshots" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 px-4 pt-5">
      <nav
        className="
          relative mx-auto flex max-w-6xl
          items-center justify-between
          rounded-full border
          border-[var(--border)]
          bg-[var(--surface)]/90
          px-6 py-3
          shadow-sm backdrop-blur-xl
        "
      >
        {/* Logo */}

        <Link
          to="/"
          className="font-heading text-2xl font-semibold"
          onClick={() => setMenuOpen(false)}
        >
          sejal
          <span className="text-[var(--accent)]">.</span>
        </Link>

        {/* Desktop navigation */}

        <div className="hidden items-center gap-2 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm
                font-medium transition-colors
                ${
                  isActive
                    ? "bg-lavender text-plum dark:bg-plum dark:text-white"
                    : "text-[var(--muted)] hover:bg-lavender/30"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Theme and mobile menu buttons */}

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
            className="
              rounded-full p-2.5
              transition-colors
              hover:bg-lavender/30
            "
          >
            {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="rounded-full p-2 lg:hidden"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {/* Mobile navigation */}

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="
                absolute left-0 right-0 top-[calc(100%+12px)]
                flex flex-col gap-2 rounded-3xl
                border border-[var(--border)]
                bg-[var(--surface)]
                p-4 shadow-lg lg:hidden
              "
            >
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-medium
                    ${
                      isActive
                        ? "bg-lavender text-plum"
                        : "hover:bg-lavender/30"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
