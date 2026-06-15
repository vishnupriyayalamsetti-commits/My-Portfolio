import React from "react";
import { Github, Linkedin, Mail, Heart, Code2, ArrowUp } from "lucide-react";
import { personalInfo } from "../data";

interface FooterProps {
  darkMode: boolean;
}

export default function Footer({ darkMode }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  const handleFooterScroll = (id: string) => {
    const elem = document.getElementById(id);
    if (elem) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = elem.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer
      id="footer-node"
      className={`border-t transition-colors duration-300 ${
        darkMode
          ? "bg-slate-950 border-slate-800 text-slate-400"
          : "bg-slate-900 border-slate-800 text-slate-300"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="footer-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-8" id="footer-grid">
          {/* Logo and short desc */}
          <div className="md:col-span-5 space-y-4" id="footer-desc-col">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={scrollToTop} id="footer-logo">
              <div className="p-2 rounded-lg bg-blue-600 text-white">
                <Code2 className="w-5 h-5" />
              </div>
              <span className="font-sans font-black text-xl tracking-tight text-white">
                Vishnu Priya
              </span>
            </div>
            <p className="font-sans text-sm max-w-sm leading-relaxed" id="footer-bio-p">
              Final-year B.Tech student transitioning into software and web engineering fields. Merging elegant layouts and hardware algorithms with dedicated accuracy.
            </p>
          </div>

          {/* Quick links list */}
          <div className="md:col-span-4 space-y-4" id="footer-shortcuts-col">
            <h5 className="font-sans font-bold text-sm uppercase tracking-wider text-white">
              Shortcut Indexes
            </h5>
            <ul className="grid grid-cols-2 gap-2 text-sm font-sans" id="footer-shortcuts-ul">
              <li>
                <button
                  id="foot-btn-home"
                  onClick={() => handleFooterScroll("home")}
                  className="hover:text-blue-500 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  id="foot-btn-about"
                  onClick={() => handleFooterScroll("about")}
                  className="hover:text-blue-500 transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  id="foot-btn-skills"
                  onClick={() => handleFooterScroll("skills")}
                  className="hover:text-blue-500 transition-colors"
                >
                  Skills
                </button>
              </li>
              <li>
                <button
                  id="foot-btn-projects"
                  onClick={() => handleFooterScroll("projects")}
                  className="hover:text-blue-500 transition-colors"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  id="foot-btn-cert"
                  onClick={() => handleFooterScroll("certifications")}
                  className="hover:text-blue-500 transition-colors"
                >
                  Certificates
                </button>
              </li>
              <li>
                <button
                  id="foot-btn-res"
                  onClick={() => handleFooterScroll("resume")}
                  className="hover:text-blue-500 transition-colors"
                >
                  CV / Resume
                </button>
              </li>
            </ul>
          </div>

          {/* Quick accounts */}
          <div className="md:col-span-3 space-y-4 text-left" id="footer-socials-col">
            <h5 className="font-sans font-bold text-sm uppercase tracking-wider text-white">
              Social Links
            </h5>
            <div className="flex items-center space-x-3" id="footer-social-icons">
              <a
                href={personalInfo.linkedin}
                id="footer-lh-linkedin"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-800 text-slate-300 hover:text-blue-500 hover:bg-slate-700 transition-all transform hover:scale-110"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.github}
                id="footer-lh-github"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-all transform hover:scale-110"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                id="footer-lh-email"
                className="p-2.5 rounded-lg bg-slate-800 text-slate-300 hover:text-red-400 hover:bg-slate-700 transition-all transform hover:scale-110"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Lower row: Copyright and scroll upwards */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 text-xs font-sans" id="footer-copyright-row">
          <p id="copyright-text">
            &copy; {currentYear} {personalInfo.name}. All Rights Reserved.
          </p>

          <div className="flex items-center gap-4" id="footer-copyright-sub">
            <span className="flex items-center gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> in Visakhapatnam, India
            </span>

            <button
              id="btn-scroll-top"
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              title="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
