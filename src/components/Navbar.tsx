import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sun, Moon, Menu, X, Code2 } from "lucide-react";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Certifications", id: "certifications" },
  { label: "Resume", id: "resume" },
  { label: "Contact", id: "contact" },
];

export default function Navbar({
  darkMode,
  setDarkMode,
  activeSection,
  setActiveSection,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(id);
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? "bg-slate-900/90 backdrop-blur-md shadow-lg border-b border-slate-800"
            : "bg-white/90 backdrop-blur-md shadow-md border-b border-slate-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div
            id="nav-logo"
            onClick={() => scrollToSection("home")}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className={`p-2 rounded-xl transition-colors ${
              darkMode ? "bg-blue-900/50 text-blue-400" : "bg-blue-50 text-blue-600"
            }`}>
              <Code2 className="w-5 h-5 transition-transform group-hover:rotate-12" id="nav-logo-icon" />
            </div>
            <span className={`font-sans font-bold text-lg sm:text-xl tracking-tight transition-colors ${
              darkMode ? "text-white group-hover:text-blue-400" : "text-slate-900 group-hover:text-blue-600"
            }`}>
              Vishnu Priya
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1" id="desktop-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-btn-${item.id}`}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-2 font-sans text-sm font-medium transition-all duration-200 rounded-lg ${
                  activeSection === item.id
                    ? darkMode
                      ? "text-blue-400 bg-blue-950/40"
                      : "text-blue-600 bg-blue-50"
                    : darkMode
                    ? "text-slate-300 hover:text-white hover:bg-slate-800/50"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-blue-500 rounded-full"
                    transition={{ type: "smooth", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Interactions (Theme and Mobile CTA) */}
          <div className="flex items-center space-x-4" id="nav-controls">
            {/* Theme Toggle */}
            <button
              id="theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-xl transition-all duration-200 hover:scale-105 ${
                darkMode
                  ? "bg-slate-800 text-yellow-400 hover:bg-slate-700 hover:text-yellow-300"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-950"
              }`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Mobile menu toggle */}
            <button
              id="mobile-menu-btn"
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 rounded-xl transition-colors ${
                darkMode
                  ? "text-slate-300 hover:text-white hover:bg-slate-800"
                  : "text-slate-600 hover:text-slate-905 hover:bg-slate-100"
              }`}
              aria-label="Toggle Mobile Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden overflow-hidden transition-colors border-t ${
              darkMode
                ? "bg-slate-900 border-slate-800 text-slate-200"
                : "bg-white border-slate-100 text-slate-800"
            }`}
          >
            <div className="px-4 py-3 space-y-1.5 shadow-inner">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`mobile-nav-btn-${item.id}`}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left block px-4 py-3 text-base font-medium rounded-xl transition-all ${
                    activeSection === item.id
                      ? darkMode
                        ? "text-white bg-blue-950/60 border-l-4 border-blue-500 pl-3"
                        : "text-blue-600 bg-blue-50 border-l-4 border-blue-600 pl-3"
                      : darkMode
                      ? "hover:bg-slate-800 text-slate-300 hover:text-white"
                      : "hover:bg-slate-50 text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
