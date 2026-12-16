export interface JourneyItem {
  title: string;
  organisation: string;
  period?: string;
  description: string;
  logo: string;
  skills?: string[];
  certificate?: string;
  color?: string;
  upcoming?: boolean;
}

export const experiences: JourneyItem[] = [
  {
    title: "Incoming Software Engineering Intern",
    organisation: "Visa",
    period: "Summer 2027",
    description: "Selected for a software engineering internship at Visa.",
    logo: "visa.png",
    upcoming: true,
  },
  {
    title: "Summer Research Intern",
    organisation: "IGDTUW",
    period: "Jun 2026 – Aug 2026",
    description:
      "Completed an eight-week research internship on the stability and robustness of Explainable AI using SHAP and LIME.",
    logo: "igdtuw.png",
    skills: ["Explainable AI", "Machine Learning", "SHAP", "LIME"],
    certificate: "research-internship.png",
  },
  {
    title: "WiSH Hardware Mentee",
    organisation: "Texas Instruments",
    period: "May 2026 – Jun 2026",
    description:
      "Participated in the Women in Semiconductor and Hardware mentorship programme, gaining hands-on exposure to analog electronics, digital design and embedded systems.",
    logo: "texas-instruments.png",
    skills: [
      "Digital Design",
      "Analog Electronics",
      "Embedded Systems",
      "MSP430",
    ],
  },
  {
    title: "Generative AI & Prompt Engineering Intern",
    organisation: "IGDTUW × Sansoftech",
    period: "Jun 2025 – Jul 2025",
    description:
      "Completed a six-week summer internship focused on Generative AI and Prompt Engineering, organised by IGDTUW in association with Sansoftech Services.",
    logo: "sansoftech.png",
    skills: ["Generative AI", "Prompt Engineering"],
    certificate: "sansoftech-internship.png",
  },
];

export const achievements: JourneyItem[] = [
  {
    title: "Semi-Finalist",
    organisation: "Flipkart GRiD 8.0",
    period: "September 2026",
    description: "Advanced to the semi-final stage of Flipkart GRiD 8.0.",
    logo: "flipkart.png",
    certificate: "flipkart-grid.png",
    color: "#E1EAF5",
  },
  {
    title: "2nd Place",
    organisation: "Texas Instruments WiSH'26",
    period: "June 2026",
    description:
      "Secured second place in the Design Thinking Group Challenge under the Hardware Track with our project, SignalSense.",
    logo: "texas-instruments.png",
    certificate: "wish-achievement.png",
    color: "#E5DEF3",
  },
  {
    title: "Top 15,000",
    organisation: "Google Big Code 2026",
    period: "March 2026",
    description:
      "Placed among the top 15,000 participants in Google Big Code 2026.",
    logo: "google.png",
    color: "#E0EADB",
  },
];

export const mentorships: JourneyItem[] = [
  {
    title: "Mentee",
    organisation: "Codess.Cafe",
    description:
      "Part of a mentorship community supporting women in technology.",
    logo: "codess-cafe.png",
  },
  {
    title: "Season 12 Scholar",
    organisation: "SheFi",
    description:
      "Selected for an educational programme exploring decentralised finance and Web3.",
    logo: "shefi.png",
  },
  {
    title: "DSA Mentee",
    organisation: "GDG on Campus",
    description:
      "Participated in a mentorship programme focused on data structures and algorithms using C++.",
    logo: "gdg.png",
  },
  {
    title: "AI/ML Mentee",
    organisation: "Lean In @ IGDTUW",
    description:
      "Explored artificial intelligence and machine learning through a peer mentorship programme.",
    logo: "lean-in.png",
  },
];

export const leadership: JourneyItem[] = [
  {
    title: "Sponsorship Team Member",
    organisation: "MLSA Student Chapter, IGDTUW",
    period: "Jun 2025 – Sep 2026",
    description:
      "Contributed to sponsorship-related activities and supported the student chapter's initiatives.",
    logo: "mlsa.png",
  },
  {
    title: "PR Team Core Member",
    organisation: "TechNeeds IGDTUW",
    period: "Sep 2024 – Jun 2025",
    description:
      "Contributed to public relations and communication activities for the student community.",
    logo: "techneeds.png",
  },
  {
    title: "Sponsorship Coordinator",
    organisation: "Taarangana 2025",
    period: "Jan 2025 – Mar 2025",
    description:
      "Coordinated sponsorship activities for Taarangana, IGDTUW's annual cultural festival.",
    logo: "taarangana.png",
  },
];
