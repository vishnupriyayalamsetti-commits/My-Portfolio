import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  // Read theme of preference from localStorage or default to false (Light Theme first as recommended, but customizable)
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const cached = localStorage.getItem("portfolio-theme");
    return cached ? cached === "dark" : true; // Default to dark for premium AI Enthusiast look, but toggleable!
  });

  const [activeSection, setActiveSection] = useState<string>("home");

  // Keep dark class synced on the HTML layout node and cache state
  useEffect(() => {
    const rootNode = document.documentElement;
    if (darkMode) {
      rootNode.classList.add("dark");
      localStorage.setItem("portfolio-theme", "dark");
    } else {
      rootNode.classList.remove("dark");
      localStorage.setItem("portfolio-theme", "light");
    }
  }, [darkMode]);

  // Set up an active section IntersectionObserver to support dynamic scroll-spy
  useEffect(() => {
    const sectionIds = ["home", "about", "skills", "projects", "certifications", "resume", "contact"];
    
    // We trigger when elements occupy the dominant mid-range of the container viewport
    const options = {
      root: null,
      rootMargin: "-30% 0px -50% 0px",
      threshold: 0,
    };

    const callback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(callback, options);

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      id="app-root-container"
      className={`min-h-screen transition-colors duration-300 relative ${
        darkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-800"
      }`}
    >
      {/* Dynamic Header Navbar Section */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Contents Segment */}
      <main id="app-main-content">
        <Home darkMode={darkMode} />
        <About darkMode={darkMode} />
        <Skills darkMode={darkMode} />
        <Projects darkMode={darkMode} />
        <Certifications darkMode={darkMode} />
        <Resume darkMode={darkMode} />
        <Contact darkMode={darkMode} />
      </main>

      {/* Bottom Professional Footer */}
      <Footer darkMode={darkMode} />
    </div>
  );
}
