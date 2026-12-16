export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  accent: string;
  github?: string;
  demo?: string;
  achievement?: string;
};

export const projects: Project[] = [
  {
    id: "adaptive-ai",
    title: "Adaptive AI Agent",
    category: "Full-stack Development · AI",
    description:
      "An AI-powered conversational application that uses contextual memory to provide more personalised and relevant responses.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Firebase",
      "Qdrant",
      "Gemini API",
    ],
    image: "images/projects/adaptive-ai.webp",
    accent: "#DCD3F5",
    github: "https://github.com/whilesejalcodes/adaptive-ai",
    demo: "https://adaptive-ai-adaptive-ai-agent-sc67-3ilg5wvpx.vercel.app/",
  },

  {
    id: "sejora",
    title: "Sejora",
    category: "Full-stack Development · Personal Finance",
    description:
      "A personal finance application that helps users manage their finances, visualise spending habits and gain AI-powered financial insights.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Firebase",
      "Recharts",
      "Gemini API",
      "Zod",
      "Vitest",
    ],
    image: "images/projects/sejora.webp",
    accent: "#DFE8D8",
    github: "https://github.com/whilesejalcodes/sejora-personal-finance",
    demo: "https://sejora.onrender.com/",
  },

  {
    id: "network-analyzer",
    title: "Network Packet Analyzer",
    category: "Computer Networks · Deep Packet Inspection",
    description:
      "A network packet analysis application with a multithreaded C++ engine for processing PCAP files and a web interface for visualising network traffic.",
    technologies: [
      "C++17",
      "pthreads",
      "PCAP",
      "Node.js",
      "Express.js",
      "TypeScript",
      "React",
      "Vite",
    ],
    image: "images/projects/network-analyzer.webp",
    accent: "#DCE7F3",
    github: "https://github.com/whilesejalcodes/Network_Packet_Analyser",
    demo: "https://network-packet-analyser.onrender.com/",
  },

  {
    id: "credit-risk",
    title: "Credit Risk Assessment Dashboard",
    category: "Machine Learning · Data Science",
    description:
      "An interactive machine learning dashboard that assesses loan applicants' credit risk using Logistic Regression, providing real-time predictions, confidence scores and risk-based recommendations.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Streamlit",
      "Joblib",
    ],
    image: "images/projects/credit-risk.webp",
    accent: "#EBC5CE",
    github:
      "https://github.com/whilesejalcodes/Credit-Risk-Assessment-Dashboard",
    demo: "https://credit-risk-assessment-dashboard.streamlit.app/",
  },

  {
    id: "signalsense",
    title: "SignalSense",
    category: "Electronics · Design Thinking",
    description:
      "An adaptive traffic signal solution designed to address traffic congestion through intelligent traffic management.",
    technologies: ["Embedded Systems", "Electronics", "Design Thinking"],
    image: "images/projects/signalsense.webp",
    accent: "#F3E4D3",
    github: "https://github.com/whilesejalcodes/SignalSense",
    achievement: "2nd Place — TI WiSH Hardware Track",
  },

  {
    id: "fire-alarm",
    title: "Smart Fire Alarm System",
    category: "Embedded Systems · Electronics",
    description:
      "A simulation-based fire detection and alarm system that combines temperature, smoke and flame inputs using hybrid threshold-based logic and multi-sensor voting to classify potential fire hazards.",
    technologies: [
      "Arduino Uno",
      "C/C++",
      "Wokwi",
      "I2C",
      "Embedded Systems",
      "Sensor Fusion",
    ],
    image: "images/projects/fire-alarm.webp",
    accent: "#F5E8BD",
    github: "https://github.com/whilesejalcodes/Fire_Alarm_System",
  },
];
