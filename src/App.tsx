import { Routes, Route, Link } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import SEO from "./components/SEO";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Journey from "./pages/Journey";
import Snapshots from "./pages/Snapshots";
import Contact from "./pages/Contact";

function PlaceholderPage({ title }: { title: string }) {
  return (
    <main
      className="
        mx-auto flex min-h-[70vh]
        max-w-6xl flex-col items-center
        justify-center gap-5 px-6 text-center
      "
    >
      <h1 className="font-heading text-5xl">{title}</h1>

      <p className="text-[var(--muted)]">This page could not be found.</p>

      <Link to="/" className="text-sm font-medium text-[var(--accent)]">
        ← Back to home
      </Link>
    </main>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <SEO />

      <ScrollToTop />

      <Navbar />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/projects" element={<Projects />} />

          <Route path="/journey" element={<Journey />} />

          <Route path="/snapshots" element={<Snapshots />} />

          <Route path="/contact" element={<Contact />} />

          <Route
            path="*"
            element={<PlaceholderPage title="Page not found" />}
          />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}
