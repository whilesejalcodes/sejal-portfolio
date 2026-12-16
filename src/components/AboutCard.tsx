import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type AboutCardProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export default function AboutCard({
  children,
  className = "",
  delay = 0,
}: AboutCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : delay,
      }}
      className={`
        min-w-0 rounded-[2rem]
        border border-[var(--border)]
        bg-[var(--surface)]
        p-6 sm:p-8
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
