import React from "react";
import { motion } from "motion/react";
import { GraduationCap, BookOpen, School, Calendar, Award, Sparkles, MapPin } from "lucide-react";
import { personalInfo, educationHistory } from "../data";

interface AboutProps {
  darkMode: boolean;
}

export default function About({ darkMode }: AboutProps) {
  // Render correct icon based on the name stored in metadata
  const getIcon = (name: string) => {
    switch (name) {
      case "GraduationCap":
        return <GraduationCap className="w-6 h-6" />;
      case "BookOpen":
        return <BookOpen className="w-6 h-6" />;
      case "School":
        return <School className="w-6 h-6" />;
      default:
        return <GraduationCap className="w-6 h-6" />;
    }
  };

  return (
    <section
      id="about"
      className={`py-20 transition-colors duration-300 relative ${
        darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-800"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="about-container">
        {/* Section Header */}
        <div className="text-center mb-16" id="about-header">
          <h2 className="text-xs uppercase tracking-widest text-blue-500 font-bold mb-2">
            About Me
          </h2>
          <h3 className={`font-sans font-extrabold text-3xl sm:text-4xl tracking-tight ${
            darkMode ? "text-white" : "text-slate-900"
          }`}>
            My Journey & Background
          </h3>
          <div className="w-12 h-1 bg-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="about-layout-grid">
          {/* Left Column: Intros & Goals */}
          <div className="lg:col-span-5 space-y-6" id="about-text-column">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`p-6 sm:p-8 rounded-2xl border transition-all ${
                darkMode
                  ? "bg-slate-950/60 border-slate-800"
                  : "bg-slate-50 border-slate-200"
              }`}
              id="intro-card"
            >
              <h4 className="flex items-center gap-2 font-sans font-bold text-xl mb-4 text-blue-500">
                <Sparkles className="w-5 h-5 animate-pulse" />
                Who I Am
              </h4>
              <p className={`font-sans text-sm sm:text-base leading-relaxed mb-6 ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}>
                {personalInfo.aboutText}
              </p>

              <div className="border-t border-dashed border-slate-700/40 pt-6 space-y-3" id="quick-identifiers">
                <div className="flex items-center gap-3 text-sm" id="id-location">
                  <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
                  <span className={darkMode ? "text-slate-300" : "text-slate-600"}>
                    <strong>Based In:</strong> Visakhapatnam, AP, India
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm" id="id-interest">
                  <Award className="w-4 h-4 text-blue-500 shrink-0" />
                  <span className={darkMode ? "text-slate-300" : "text-slate-600"}>
                    <strong>Key Focus:</strong> Java Development, Web Dev & AI
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`p-6 rounded-2xl border ${
                darkMode
                  ? "bg-gradient-to-r from-blue-950/40 to-slate-950/40 border-blue-900/40"
                  : "bg-blue-50/50 border-blue-100"
              }`}
              id="goals-card"
            >
              <h4 className={`font-sans font-bold text-lg mb-2 ${
                darkMode ? "text-white" : "text-slate-900"
              }`}>
                My Career Aspirations
              </h4>
              <p className={`font-sans text-sm leading-relaxed ${
                darkMode ? "text-slate-400" : "text-slate-600"
              }`}>
                As a final-year engineering student, my immediate goal is to secure a Software Developer role in a progressive organization where I can apply my problem-solving abilities. I aim to grow into an expert full-stack developer who integrates Machine Learning and AI algorithms into mainstream consumer applications.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Key Educations */}
          <div className="lg:col-span-7 space-y-6" id="about-education-column">
            <h4 className={`font-sans font-bold text-xl inline-flex items-center gap-2 mb-2 px-1 ${
              darkMode ? "text-white" : "text-slate-900"
            }`} id="education-sub-title">
              <GraduationCap className="w-5 h-5 text-blue-500" />
              Educational Timeline
            </h4>

            <div className="space-y-6 relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 pl-6" id="education-timeline">
              {educationHistory.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className={`relative p-5 sm:p-6 rounded-2xl border transition-all hover:shadow-md ${
                    idx === 0
                      ? darkMode
                        ? "bg-slate-950 border-blue-800/40 shadow-blue-500/5 hover:border-blue-700/60"
                        : "bg-blue-50/30 border-blue-200/60 hover:border-blue-300"
                      : darkMode
                      ? "bg-slate-950/60 border-slate-800 hover:border-slate-700"
                      : "bg-slate-50/50 border-slate-200 hover:border-slate-300"
                  }`}
                  id={`edu-card-${edu.id}`}
                >
                  {/* Timeline bullet dot */}
                  <div className={`absolute -left-[35px] top-6 p-1.5 rounded-full border-2 transform -translate-x-1/2 transition-colors ${
                    idx === 0
                      ? "bg-blue-500 border-blue-400 text-white"
                      : darkMode
                      ? "bg-slate-950 border-slate-800 text-slate-400"
                      : "bg-white border-slate-300 text-slate-500"
                  }`} id={`timeline-bullet-${edu.id}`}>
                    {getIcon(edu.iconName)}
                  </div>

                  {/* Period Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3" id={`edu-period-meta-${edu.id}`}>
                    <span className={`inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-0.5 rounded-full ${
                      idx === 0
                        ? "bg-blue-500/10 text-blue-400"
                        : darkMode
                        ? "bg-slate-800 text-slate-400"
                        : "bg-slate-100 text-slate-600"
                    }`}>
                      <Calendar className="w-3 h-3" />
                      {edu.period}
                    </span>
                    <span className="font-mono text-xs font-bold text-emerald-500" id={`score-${edu.id}`}>
                      {edu.score}
                    </span>
                  </div>

                  {/* Title & Organization */}
                  <h5 className={`font-sans font-bold text-base sm:text-lg tracking-tight ${
                    darkMode ? "text-white" : "text-slate-900"
                  }`}>
                    {edu.degree}
                  </h5>
                  <p className="font-sans text-xs sm:text-sm font-semibold text-blue-500 mb-2">
                    {edu.institution}
                  </p>

                  {/* Description */}
                  {edu.description && (
                    <p className={`font-sans text-xs sm:text-sm leading-relaxed ${
                      darkMode ? "text-slate-400" : "text-slate-600"
                    }`} id={`edu-description-${edu.id}`}>
                      {edu.description}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
