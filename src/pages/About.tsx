import {
  GraduationCap,
  MapPin,
  CalendarDays,
  Code2,
  Server,
  Brain,
  Braces,
  Cpu,
  Network,
  Wallet,
  Headphones,
  Palette,
  NotebookPen,
  Sparkles,
  Heart,
} from "lucide-react";

import AboutCard from "../components/AboutCard";

import {
  education,
  technicalInterests,
  techStack,
  hobbies,
} from "../data/about";

import {
  SiCplusplus,
  SiPython,
  SiJavascript,
  SiReact,
  SiHtml5,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiFirebase,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiGooglegemini,
  SiGit,
  SiGithub,
  SiPostman,
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa6";

import { VscVscode } from "react-icons/vsc";

import {
  TbSql,
  TbApi,
  TbCircuitCell,
  TbMathFunction,
  TbCpu,
  TbDatabase,
} from "react-icons/tb";

import type { IconType } from "react-icons";

const technicalIcons = {
  code: Code2,
  server: Server,
  brain: Brain,
  algorithm: Braces,
  chip: Cpu,
  network: Network,
};

const hobbyIcons = {
  finance: Wallet,
  music: Headphones,
  colouring: Palette,
  journal: NotebookPen,
};

const hobbyColors = {
  sage: "bg-[#e1ebdc] dark:bg-[#303d32]",
  lavender: "bg-[#e8e0f6] dark:bg-[#3c304e]",
  rose: "bg-[#f3dce2] dark:bg-[#493039]",
  beige: "bg-[#f0e5d4] dark:bg-[#42392e]",
};

const techIcons: Record<string, { icon: IconType; color: string }> = {
  "C++": {
    icon: SiCplusplus,
    color: "#00599C",
  },
  Python: {
    icon: SiPython,
    color: "#3776AB",
  },
  JavaScript: {
    icon: SiJavascript,
    color: "#D4B500",
  },
  SQL: {
    icon: TbSql,
    color: "#4479A1",
  },
  React: {
    icon: SiReact,
    color: "#149ECA",
  },
  HTML: {
    icon: SiHtml5,
    color: "#E34F26",
  },
  CSS: {
    icon: FaCss3Alt,
    color: "#1572B6",
  },
  "Tailwind CSS": {
    icon: SiTailwindcss,
    color: "#06B6D4",
  },
  "Node.js": {
    icon: SiNodedotjs,
    color: "#339933",
  },
  "Express.js": {
    icon: SiExpress,
    color: "currentColor",
  },
  "REST APIs": {
    icon: TbApi,
    color: "#8B5CF6",
  },
  PostgreSQL: {
    icon: SiPostgresql,
    color: "#4169E1",
  },
  Firebase: {
    icon: SiFirebase,
    color: "#FF9100",
  },
  Qdrant: {
    icon: TbDatabase,
    color: "#DC244C",
  },
  NumPy: {
    icon: SiNumpy,
    color: "#4D77CF",
  },
  Pandas: {
    icon: SiPandas,
    color: "#8064B5",
  },
  "Scikit-learn": {
    icon: SiScikitlearn,
    color: "#F89939",
  },
  "Gemini API": {
    icon: SiGooglegemini,
    color: "#5686F5",
  },
  Verilog: {
    icon: TbCircuitCell,
    color: "#64748B",
  },
  MATLAB: {
    icon: TbMathFunction,
    color: "#E87524",
  },
  MSP430: {
    icon: TbCpu,
    color: "#CC0000",
  },
  Git: {
    icon: SiGit,
    color: "#F05032",
  },
  GitHub: {
    icon: SiGithub,
    color: "currentColor",
  },
  "VS Code": {
    icon: VscVscode,
    color: "#007ACC",
  },
  Postman: {
    icon: SiPostman,
    color: "#FF6C37",
  },
};

export default function About() {
  return (
    <main
      className="
    mx-auto w-full max-w-6xl
    px-6 pb-20
    pt-8 sm:pt-10 lg:pt-12
  "
    >
      {/* Page heading */}

      <header className="mb-8 sm:mb-10">
        <p
          className="
            mb-2 font-handwritten text-2xl
            text-[var(--accent)]
          "
        >
          A little introduction
        </p>

        <h1
          className="
            font-heading text-4xl
            font-semibold tracking-tight
            sm:text-5xl lg:text-6xl
          "
        >
          About me
          <span className="text-[var(--accent)]">.</span>
        </h1>
      </header>

      {/* Main bento grid */}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
        {/* Introduction */}

        <AboutCard className="lg:col-span-3">
          <div className="mb-5 flex items-center gap-3">
            <Sparkles size={23} className="text-[var(--accent)]" />

            <h2 className="font-heading text-2xl font-semibold">Hi again!</h2>
          </div>

          <div
            className="
              space-y-4 text-base leading-relaxed
              text-[var(--muted)] sm:text-lg
            "
          >
            <p>
              I'm Sejal, an Electronics and Communication Engineering student
              specialising in Artificial Intelligence at IGDTUW, Delhi.
            </p>

            <p>
              Although my degree is rooted in electronics, I've developed a
              strong interest in software development. I enjoy working on
              projects that allow me to explore different technologies and
              understand how they fit together.
            </p>

            <p>
              I like understanding the why behind things, whether it's a piece
              of code, an electronic circuit or something completely unrelated
              to engineering.
            </p>
          </div>
        </AboutCard>

        {/* Education */}

        <AboutCard
          delay={0.1}
          className="
            !bg-[#eee8f8]
            dark:!bg-[#352b43]
            lg:col-span-2
          "
        >
          <div className="mb-5 flex items-center gap-3">
            <GraduationCap size={25} className="text-[var(--accent)]" />

            <h2 className="font-heading text-2xl font-semibold">Education</h2>
          </div>

          <h3 className="font-heading text-xl font-semibold">
            {education.shortName}
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
            {education.university}
          </p>

          <div className="mt-5 space-y-2">
            <p className="font-semibold">{education.degree}</p>

            <p className="text-sm leading-relaxed">{education.branch}</p>

            <p className="text-sm text-[var(--muted)]">
              Specialisation in {education.specialization}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
            <span className="flex items-center gap-2 text-sm text-[var(--muted)]">
              <CalendarDays size={15} />
              {education.duration}
            </span>

            <span className="flex items-center gap-2 text-sm text-[var(--muted)]">
              <MapPin size={15} />
              {education.location}
            </span>
          </div>

          <div className="mt-5 border-t border-[var(--border)] pt-4">
            <p className="text-sm text-[var(--muted)]">
              CGPA:{" "}
              <span className="font-semibold text-[var(--accent)]">
                {education.cgpa}/10
              </span>
            </p>
          </div>
        </AboutCard>

        {/* Technical interests */}

        <AboutCard className="lg:col-span-5">
          <div className="mb-7">
            <h2 className="font-heading text-2xl font-semibold sm:text-3xl">
              Technical interests
            </h2>

            <p className="mt-2 text-[var(--muted)]">
              The areas of technology I enjoy exploring.
            </p>
          </div>

          <div
            className="
              grid grid-cols-1 gap-4
              sm:grid-cols-2 lg:grid-cols-3
            "
          >
            {technicalInterests.map((interest) => {
              const Icon =
                technicalIcons[interest.icon as keyof typeof technicalIcons];

              return (
                <div
                  key={interest.title}
                  className="
                    rounded-2xl border
                    border-[var(--border)]
                    p-5 transition-colors
                    hover:bg-lavender/15
                  "
                >
                  <div
                    className="
                      mb-4 flex h-11 w-11
                      items-center justify-center
                      rounded-xl bg-lavender/50
                      text-plum
                      dark:bg-plum/50
                      dark:text-lavender
                    "
                  >
                    <Icon size={22} strokeWidth={1.7} />
                  </div>

                  <h3 className="font-semibold">{interest.title}</h3>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {interest.description}
                  </p>
                </div>
              );
            })}
          </div>
        </AboutCard>

        {/* Tech stack */}

        <AboutCard className="lg:col-span-5">
          <div className="mb-8">
            <h2 className="font-heading text-2xl font-semibold sm:text-3xl">
              My tech stack
            </h2>

            <p className="mt-2 text-[var(--muted)]">
              Languages, frameworks and tools I've worked with.
            </p>
          </div>

          <div
            className="
              grid grid-cols-1 gap-x-10 gap-y-7
              sm:grid-cols-2 lg:grid-cols-3
            "
          >
            {techStack.map((group) => (
              <div key={group.category}>
                <h3 className="mb-3 text-sm font-semibold text-[var(--muted)]">
                  {group.category}
                </h3>

                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => {
                    const technology = techIcons[skill];
                    const Icon = technology?.icon;

                    return (
                      <span
                        key={skill}
                        className="
                    inline-flex items-center gap-2
                    rounded-xl border
                    border-[var(--border)]
                    bg-[var(--background)]
                    px-3.5 py-2.5
                    text-sm font-medium
                    transition-all duration-200
                    hover:-translate-y-0.5
                    hover:border-[var(--accent)]
                    hover:shadow-sm
        "
                      >
                        {Icon && (
                          <Icon
                            size={20}
                            style={{ color: technology.color }}
                            className="shrink-0"
                            aria-hidden="true"
                          />
                        )}

                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </AboutCard>
      </div>

      {/* Beyond engineering */}

      <section className="mt-16 sm:mt-20">
        <div className="mb-10">
          <p
            className="
              mb-2 font-handwritten text-2xl
              text-[var(--accent)]
            "
          >
            A few of my favourite things
          </p>

          <h2
            className="
              flex flex-wrap items-center gap-3
              font-heading text-3xl font-semibold
              sm:text-4xl
            "
          >
            Beyond engineering
            <Heart
              aria-hidden="true"
              size={25}
              strokeWidth={1.5}
              className="text-[var(--accent)]"
            />
          </h2>
        </div>

        {/* Scrapbook-inspired hobby cards */}

        <div
          className="
            grid grid-cols-1 gap-6
            sm:grid-cols-2 lg:grid-cols-4
          "
        >
          {hobbies.map((hobby, index) => {
            const Icon = hobbyIcons[hobby.icon as keyof typeof hobbyIcons];

            const color = hobbyColors[hobby.color as keyof typeof hobbyColors];

            return (
              <AboutCard
                key={hobby.title}
                delay={index * 0.08}
                className="
                  relative !rounded-2xl
                  !border-0 !bg-transparent !p-0
                "
              >
                <div
                  className={`
                    relative h-full min-h-[210px]
                    rounded-2xl p-6 pt-9
                    shadow-sm transition-transform
                    duration-300 hover:-translate-y-1
                    ${color}
                  `}
                >
                  {/* Decorative washi tape */}

                  <div
                    aria-hidden="true"
                    className="
                      absolute -top-3 left-1/2
                      h-6 w-20 -translate-x-1/2
                      -rotate-6
                      bg-[#d6bd9d]/60
                      dark:bg-[#bca58b]/50
                    "
                  />

                  <Icon
                    size={32}
                    strokeWidth={1.5}
                    className="mb-5 text-[var(--accent)]"
                  />

                  <h3 className="font-handwritten text-3xl font-semibold">
                    {hobby.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                    {hobby.description}
                  </p>
                </div>
              </AboutCard>
            );
          })}
        </div>
      </section>
    </main>
  );
}
