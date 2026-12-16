import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://sejalthakur.vercel.app";

interface PageMetadata {
  title: string;
  description: string;
}

const pageMetadata: Record<string, PageMetadata> = {
  "/": {
    title: "Sejal Thakur | Developer & Engineering Student",
    description:
      "Sejal Thakur is an engineering student at IGDTUW and a software developer interested in full-stack development, artificial intelligence, machine learning and building meaningful technology.",
  },

  "/about": {
    title: "About Me | Sejal Thakur",
    description:
      "Get to know Sejal Thakur, her educational background, technical skills, interests and passion for technology.",
  },

  "/projects": {
    title: "Projects | Sejal Thakur",
    description:
      "Explore Sejal Thakur's projects in software development, artificial intelligence, machine learning and electronics.",
  },

  "/journey": {
    title: "My Journey | Sejal Thakur",
    description:
      "Discover Sejal Thakur's engineering journey, professional experiences, achievements and milestones.",
  },

  "/snapshots": {
    title: "Snapshots | Sejal Thakur",
    description:
      "A collection of photographs capturing memorable experiences and little moments from Sejal Thakur's life.",
  },

  "/contact": {
    title: "Contact | Sejal Thakur",
    description:
      "Connect with Sejal Thakur for collaborations, professional opportunities, conversations or simply to say hello.",
  },
};

function updateMeta(selector: string, content: string) {
  document.querySelector(selector)?.setAttribute("content", content);
}

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname.replace(/\/+$/, "") || "/";

    const metadata = pageMetadata[normalizedPath];

    const title = metadata?.title ?? "Page Not Found | Sejal Thakur";

    const description =
      metadata?.description ??
      "The page you are looking for could not be found.";

    const canonicalUrl = `${SITE_URL}${normalizedPath}`;

    // Browser tab title
    document.title = title;

    // Primary SEO
    updateMeta('meta[name="description"]', description);

    updateMeta(
      'meta[name="robots"]',
      metadata ? "index, follow" : "noindex, follow",
    );

    // Canonical URL
    const canonical = document.querySelector('link[rel="canonical"]');

    if (metadata) {
      canonical?.setAttribute("href", canonicalUrl);
    } else {
      canonical?.removeAttribute("href");
    }

    // Open Graph metadata
    updateMeta('meta[property="og:title"]', title);
    updateMeta('meta[property="og:description"]', description);
    updateMeta('meta[property="og:url"]', canonicalUrl);

    // Twitter / X metadata
    updateMeta('meta[name="twitter:title"]', title);
    updateMeta('meta[name="twitter:description"]', description);
  }, [pathname]);

  return null;
}
