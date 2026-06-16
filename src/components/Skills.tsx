import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Code2, Globe, Database, Wrench, Sparkles, Brain, Plus, Minus, RotateCcw, Save, Sliders, Check } from "lucide-react";
import { skillGroups } from "../data";

interface SkillsProps {
  darkMode: boolean;
}

export default function Skills({ darkMode }: SkillsProps) {
  // Initialize dynamic skills state from local storage or default data
  const [groups, setGroups] = useState(() => {
    const saved = localStorage.getItem("custom_skills_list");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to load skills", e);
      }
    }
    // Return deep copy of skillGroups
    return JSON.parse(JSON.stringify(skillGroups));
  });

  const [activeCategory, setActiveCategory] = useState("All");
  const [isTuningMode, setIsTuningMode] = useState(false);
  const [showStatusToast, setShowStatusToast] = useState<string | null>(null);

  // Auto-hide toast after 3 seconds
  useEffect(() => {
    if (showStatusToast) {
      const timer = setTimeout(() => setShowStatusToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [showStatusToast]);

  // Handle skill rating changes via interactive buttons
  const handleLevelChange = (categoryName: string, skillName: string, delta: number) => {
    setGroups((prevGroups: any) => {
      return prevGroups.map((group: any) => {
        if (group.category === categoryName) {
          return {
            ...group,
            skills: group.skills.map((skill: any) => {
              if (skill.name === skillName) {
                const newLevel = Math.max(0, Math.min(100, skill.level + delta));
                return { ...skill, level: newLevel };
              }
              return skill;
            })
          };
        }
        return group;
      });
    });
  };

  const handleSave = () => {
    localStorage.setItem("custom_skills_list", JSON.stringify(groups));
    setShowStatusToast("Skills level customizer applied successfully!");
  };

  const handleReset = () => {
    localStorage.removeItem("custom_skills_list");
    setGroups(JSON.parse(JSON.stringify(skillGroups)));
    setShowStatusToast("Restored template defaults!");
  };

  const categories = ["All", ...skillGroups.map((g) => g.category)];

  const filteredGroups = activeCategory === "All"
    ? groups
    : groups.filter((g: any) => g.category === activeCategory);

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
        <div className="text-center mb-10" id="skills-header">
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

        {/* Dynamic Controls Dashboard */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-12 p-3 sm:p-4 rounded-2xl border bg-slate-500/5 backdrop-blur-sm border-blue-500/10" id="skills-controls">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 items-center justify-center md:justify-start w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold font-sans tracking-wide transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                    : darkMode
                    ? "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                    : "bg-white border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-200 shadow-xs"
                }`}
              >
                {cat === "All" ? "⭐ All Skills" : cat}
              </button>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
            {/* Tuning Mode Toggle */}
            <button
              onClick={() => setIsTuningMode(!isTuningMode)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold font-sans tracking-wide transition-all border shadow-lg cursor-pointer ${
                isTuningMode
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-500 shadow-blue-500/20 ring-2 ring-blue-500/35 relative overflow-hidden"
                  : darkMode
                  ? "bg-slate-900 border-slate-800 text-blue-400 hover:border-blue-500/40 hover:bg-slate-850"
                  : "bg-white border-slate-200 text-blue-600 hover:border-blue-300 hover:bg-slate-50"
              }`}
              title="Click here to tune and edit percentages yourself!"
            >
              <Sliders className={`w-3.5 h-3.5 ${isTuningMode ? "animate-spin-slow" : ""}`} />
              {isTuningMode ? "✨ Editing Mode: Active" : "🛠️ Customize My Skill Percentages"}
            </button>

            {isTuningMode && (
              <>
                <button
                  onClick={handleSave}
                  className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold font-sans tracking-wide transition-all bg-emerald-600 text-white hover:bg-emerald-500 shadow-md shadow-emerald-500/25 cursor-pointer hover:scale-102 active:scale-98"
                  title="Save customized rating levels to device memory"
                >
                  <Save className="w-3.5 h-3.5" />
                  Save Changes
                </button>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold font-sans tracking-wide transition-all bg-slate-700 hover:bg-rose-600 text-white shadow-md cursor-pointer hover:scale-102 active:scale-98"
                  title="Reset ratings to default values"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Defaults
                </button>
              </>
            )}
          </div>
        </div>

        {isTuningMode && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-8 p-4 rounded-xl border text-center text-xs font-medium leading-relaxed max-w-2xl mx-auto flex items-center justify-center gap-2 ${
              darkMode ? "bg-blue-950/15 border-blue-900/30 text-blue-300" : "bg-blue-50/50 border-blue-100 text-blue-700"
            }`}
          >
            <span>💡</span>
            <span><strong>Interactive Mode Enabled:</strong> Drag the sliders to set exact values or click the <strong className="px-1.5 py-0.5 rounded bg-slate-500/10">-</strong> and <strong className="px-1.5 py-0.5 rounded bg-slate-500/10">+</strong> buttons to adjust percentages by 5%. Don't forget to click <strong>Save Changes</strong>!</span>
          </motion.div>
        )}

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="skills-grid">
          <AnimatePresence mode="popLayout">
            {filteredGroups.map((group: any, groupIdx: number) => (
              <motion.div
                key={group.category}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className={`p-6 sm:p-8 rounded-2xl border transition-all ${
                  darkMode
                    ? "bg-slate-900 border-slate-800 hover:border-slate-700 hover:shadow-indigo-500/5"
                    : "bg-white border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md"
                }`}
                id={`skill-group-card-${group.category}`}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-dashed border-slate-800/40 dark:border-slate-700/30" id={`skill-group-header-${groupIdx}`}>
                  <div className={`p-2.5 rounded-xl ${
                    darkMode ? "bg-blue-955/80 text-blue-400" : "bg-blue-50/80 text-blue-600"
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
                  {group.skills.map((skill: any, skillIdx: number) => (
                    <div key={skill.name} className="space-y-2" id={`skill-item-${groupIdx}-${skillIdx}`}>
                      <div className="flex justify-between items-center text-sm font-medium">
                        <span className={`font-sans tracking-wide ${
                          darkMode ? "text-slate-200" : "text-slate-700"
                        }`}>
                          {skill.name}
                        </span>

                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 bg-slate-500/5 rounded-md p-0.5 border border-slate-500/10">
                            <button
                              onClick={() => handleLevelChange(group.category, skill.name, -5)}
                              className="p-1 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-rose-500 hover:text-white dark:hover:bg-rose-600 transition-colors cursor-pointer"
                              title="Decrease percentage by 5%"
                            >
                              <Minus className="w-2.5 h-2.5" />
                            </button>
                            <button
                              onClick={() => handleLevelChange(group.category, skill.name, 5)}
                              className="p-1 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-600 transition-colors cursor-pointer"
                              title="Increase percentage by 5%"
                            >
                              <Plus className="w-2.5 h-2.5" />
                            </button>
                          </div>
                          <span className="font-mono text-xs text-blue-500 font-bold w-10 text-right shrink-0">
                            {skill.level}%
                          </span>
                        </div>
                      </div>

                      {/* Outer Track / Interactive Slider Overlay */}
                      <div className="relative group/range">
                        {isTuningMode ? (
                          <div className="flex items-center gap-2">
                            <input
                              type="range"
                              min="0"
                              max="100"
                              step="5"
                              value={skill.level}
                              onChange={(e) => {
                                const targetVal = Number(e.target.value);
                                handleLevelChange(group.category, skill.name, targetVal - skill.level);
                              }}
                              className="w-full h-2.5 rounded-full appearance-none bg-slate-200 dark:bg-slate-800 accent-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 cursor-ew-resize transition-all"
                              title="Drag left or right to set custom percentage"
                            />
                          </div>
                        ) : (
                          <div className={`h-2.5 w-full rounded-full overflow-hidden ${
                            darkMode ? "bg-slate-800" : "bg-slate-100"
                          }`}>
                            {/* Animated Inside Bar */}
                            <motion.div
                              initial={false}
                              animate={{ width: `${skill.level}%` }}
                              transition={{ duration: 0.4, ease: "easeOut" }}
                              className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-500 rounded-full"
                              id={`skill-bar-${group.category}-${skill.name}`}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Secondary Info banner */}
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
            Always eager to expand my toolbox. Currently studying advanced algorithms, deep learning configurations, and modern Web Frameworks.
          </p>
        </motion.div>
      </div>

      {/* Floating dynamic confirmation Toast */}
      <AnimatePresence>
        {showStatusToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%", scale: 0.9 }}
            animate={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
            exit={{ opacity: 0, y: 50, x: "-50%", scale: 0.9 }}
            className="fixed bottom-8 left-1/2 z-50 px-4 py-3 rounded-2xl bg-slate-900 dark:bg-slate-800 border border-slate-800 shadow-2xl text-white font-sans text-xs font-bold flex items-center gap-2 shrink-0 cursor-default"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500/15 flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <span>{showStatusToast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
