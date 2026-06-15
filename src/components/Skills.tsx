import React from "react";
import { motion } from "motion/react";
import { Code2, Globe, Database, Wrench, Sparkles, Brain } from "lucide-react";
import { skillGroups } from "../data";

interface SkillsProps {
  darkMode: boolean;
}

export default function Skills({ darkMode }: SkillsProps) {
  // Mapper for category icons
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Code2":
        return <Code2 className="w-5 h-5" />;
      case "Globe":
        return <Globe className="w-5 h-5" />;
      case "Database":
        return <Database className="w-5 h-5" />;
      case "Wrench":
        return <Wrench className="w-5 h-5" />;
      case "Brain":
        return <Brain className="w-5 h-5" />;
      default:
        return <Code2 className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="skills"
      className={`py-20 transition-colors duration-300 relative ${
        darkMode ? "bg-slate-950 text-white" : "bg-blue-50/20 text-slate-800"
      }`}
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="skills-container">
        {/* Section Header */}
        <div className="text-center mb-16" id="skills-header">
          <h2 className="text-xs uppercase tracking-widest text-blue-500 font-bold mb-2">
            My Skillset
          </h2>
          <h3 className={`font-sans font-extrabold text-3xl sm:text-4xl tracking-tight ${
            darkMode ? "text-white" : "text-slate-900"
          }`}>
            Expertise & Technologies
          </h3>
          <div className="w-12 h-1 bg-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="skills-grid">
          {skillGroups.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
              className={`p-6 sm:p-8 rounded-2xl border transition-all ${
                darkMode
                  ? "bg-slate-900 border-slate-800 hover:border-slate-700 hover:shadow-indigo-500/5"
                  : "bg-white border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md"
              }`}
              id={`skill-group-card-${groupIdx}`}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-dashed border-slate-800/40 dark:border-slate-700/30" id={`skill-group-header-${groupIdx}`}>
                <div className={`p-2.5 rounded-xl ${
                  darkMode ? "bg-blue-950/80 text-blue-400" : "bg-blue-50/80 text-blue-600"
                }`}>
                  {getCategoryIcon(group.iconName)}
                </div>
                <h4 className={`font-sans font-bold text-lg sm:text-xl ${
                  darkMode ? "text-white" : "text-slate-900"
                }`}>
                  {group.category}
                </h4>
              </div>

              {/* Individual Skill List with progress sliders */}
              <div className="space-y-5" id={`skill-list-${groupIdx}`}>
                {group.skills.map((skill, skillIdx) => (
                  <div key={skill.name} className="space-y-2" id={`skill-item-${groupIdx}-${skillIdx}`}>
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className={`font-sans tracking-wide ${
                        darkMode ? "text-slate-200" : "text-slate-700"
                      }`}>
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-blue-500 font-semibold">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Outer Track */}
                    <div className={`h-2.5 w-full rounded-full overflow-hidden ${
                      darkMode ? "bg-slate-800" : "bg-slate-100"
                    }`}>
                      {/* Animated Inside Bar */}
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: skillIdx * 0.1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-500 rounded-full"
                        id={`skill-bar-${groupIdx}-${skillIdx}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Secondary Badges Grid or quote banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className={`mt-12 p-6 rounded-2xl border text-center ${
            darkMode
              ? "bg-gradient-to-r from-blue-950/20 via-slate-900/50 to-indigo-950/20 border-slate-800"
              : "bg-gradient-to-r from-blue-50/40 via-white to-indigo-50/40 border-slate-200"
          }`}
          id="skills-footer-card"
        >
          <p className={`font-sans text-sm inline-flex items-center gap-2 justify-center leading-relaxed ${
            darkMode ? "text-slate-400" : "text-slate-600"
          }`}>
            <Sparkles className="w-4 h-4 text-blue-500 animate-pulse shrink-0" />
            Always eager to expand my toolbox. Currently studying advanced algorithms, deep learning configurations, are modern Web Frameworks.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
