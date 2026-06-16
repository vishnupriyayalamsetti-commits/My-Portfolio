import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Github, Leaf, Cpu, Eye, EyeOff, Code, Activity, Heart, Award, ExternalLink, Crown, Briefcase, Palette } from "lucide-react";
import { projectsList } from "../data";

interface ProjectsProps {
  darkMode: boolean;
}

export default function Projects({ darkMode }: ProjectsProps) {
  // Track which projects have their "case studies" expanded
  const [expandedProj, setExpandedProj] = useState<string | null>(null);

  const getProjectIcon = (imgKey: string) => {
    switch (imgKey) {
      case "plantation":
        return <Leaf className="w-8 h-8 text-emerald-500" />;
      case "dcmotor":
        return <Cpu className="w-8 h-8 text-blue-500" />;
      case "blood":
        return <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />;
      case "intern-ai":
        return <Award className="w-8 h-8 text-purple-500" />;
      case "case-craft":
        return <Palette className="w-8 h-8 text-orange-500" />;
      case "velvet-crown":
        return <Crown className="w-8 h-8 text-amber-500" />;
      case "career-launch":
        return <Briefcase className="w-8 h-8 text-indigo-500" />;
      default:
        return <Code className="w-8 h-8 text-indigo-500" />;
    }
  };

  const getProjectGradients = (imgKey: string) => {
    switch (imgKey) {
      case "plantation":
        return "from-emerald-500/10 to-teal-500/10 hover:shadow-emerald-500/5";
      case "dcmotor":
        return "from-blue-500/10 to-cyan-500/10 hover:shadow-blue-500/5";
      case "blood":
        return "from-rose-500/10 to-red-500/10 hover:shadow-rose-500/5";
      case "intern-ai":
        return "from-purple-500/10 to-indigo-500/10 hover:shadow-purple-500/5";
      case "case-craft":
        return "from-orange-500/10 to-amber-500/10 hover:shadow-orange-500/5";
      case "velvet-crown":
        return "from-amber-500/10 to-yellow-500/10 hover:shadow-amber-500/5";
      case "career-launch":
        return "from-indigo-500/10 to-blue-500/10 hover:shadow-indigo-500/5";
      default:
        return "from-indigo-500/10 to-blue-500/10 hover:shadow-indigo-500/5";
    }
  };

  const toggleExpand = (id: string) => {
    if (expandedProj === id) {
      setExpandedProj(null);
    } else {
      setExpandedProj(id);
    }
  };

  return (
    <section
      id="projects"
      className={`py-20 transition-colors duration-300 relative ${
        darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-800"
      }`}
    >
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="projects-container">
        {/* Section Header */}
        <div className="text-center mb-16" id="projects-header">
          <h2 className="text-xs uppercase tracking-widest text-blue-500 font-bold mb-2">
            My Portfolio
          </h2>
          <h3 className={`font-sans font-extrabold text-3xl sm:text-4xl tracking-tight ${
            darkMode ? "text-white" : "text-slate-900"
          }`}>
            Featured Academic Projects
          </h3>
          <div className="w-12 h-1 bg-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="projects-grid">
          {projectsList.map((project, idx) => {
            const isExpanded = expandedProj === project.id;
            const cardBgGradient = getProjectGradients(project.image || "");

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`flex flex-col relative rounded-3xl border overflow-hidden transition-all shadow-sm hover:shadow-lg cursor-pointer group hover:border-blue-500/50 ${
                  darkMode
                    ? "bg-slate-950 border-slate-800 hover:bg-slate-900/40"
                    : "bg-slate-50 border-slate-200 hover:bg-white"
                }`}
                id={`project-card-${project.id}`}
                onClick={() => {
                  if (project.githubUrl) {
                    window.open(project.githubUrl, "_blank", "noopener,noreferrer");
                  }
                }}
              >
                {/* Decorative Visual Top Cap representing project category */}
                <div className={`h-2.5 bg-gradient-to-r ${
                  project.image === "plantation"
                    ? "from-emerald-500 to-teal-400"
                    : project.image === "blood"
                    ? "from-rose-500 to-red-400"
                    : project.image === "intern-ai"
                    ? "from-purple-500 to-indigo-400"
                    : project.image === "case-craft"
                    ? "from-orange-500 to-amber-450"
                    : project.image === "velvet-crown"
                    ? "from-amber-500 to-yellow-450"
                    : project.image === "career-launch"
                    ? "from-indigo-500 to-purple-450"
                    : "from-blue-500 to-cyan-400"
                }`} />

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between" id={`project-card-body-${project.id}`}>
                  <div>
                    {/* Icon + Title Block */}
                    <div className="flex items-start gap-4 mb-4" id={`project-header-core-${project.id}`}>
                      <div className={`p-3 rounded-2xl shrink-0 bg-gradient-to-br ${cardBgGradient}`}>
                        {getProjectIcon(project.image || "")}
                      </div>

                      <div id={`project-meta-titles-${project.id}`}>
                        <span className={`inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider mb-1 px-2 py-0.5 rounded ${
                          project.image === "plantation"
                            ? "bg-emerald-500/10 text-emerald-500"
                            : project.image === "blood"
                            ? "bg-rose-500/10 text-rose-500"
                            : project.image === "intern-ai"
                            ? "bg-purple-500/10 text-purple-500"
                            : project.image === "case-craft"
                            ? "bg-orange-500/10 text-orange-500"
                            : project.image === "velvet-crown"
                            ? "bg-amber-500/10 text-amber-600 dark:text-amber-500"
                            : project.image === "career-launch"
                            ? "bg-indigo-500/10 text-indigo-500"
                            : "bg-blue-500/10 text-blue-500"
                        }`}>
                          {project.image === "plantation"
                            ? "Web & Ecology"
                            : project.image === "blood"
                            ? "Web & Healthcare"
                            : project.image === "intern-ai"
                            ? "AI / ML Internship"
                            : project.image === "case-craft"
                            ? "Interactive & Graphic"
                            : project.image === "velvet-crown"
                            ? "Accessories & E-Commerce"
                            : project.image === "career-launch"
                            ? "Online Job Application"
                            : "IoT & Embedded"}
                        </span>
                        <h4 className={`font-sans font-bold text-lg sm:text-xl tracking-tight leading-snug group-hover:text-blue-500 transition-colors flex items-center gap-1.5 ${
                          darkMode ? "text-white" : "text-slate-900"
                        }`}>
                          {project.title}
                          <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-blue-500 shrink-0" />
                        </h4>
                      </div>
                    </div>

                    {/* Short Description */}
                    <p className={`font-sans text-sm leading-relaxed mb-6 ${
                      darkMode ? "text-slate-300" : "text-slate-600"
                    }`} id={`project-short-desc-${project.id}`}>
                      {project.description}
                    </p>

                    {/* Technologies Tags Container */}
                    <div className="flex flex-wrap gap-2 mb-6" id={`project-tech-tags-${project.id}`}>
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className={`font-mono text-xs px-2.5 py-1 rounded-lg ${
                            darkMode
                              ? "bg-slate-900 text-slate-300 border border-slate-800"
                              : "bg-white text-slate-600 border border-slate-200"
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Expanded Case Study segment */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          id={`project-case-study-${project.id}`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden mb-6"
                        >
                          <div className={`p-4 rounded-xl text-xs sm:text-sm leading-relaxed border-l-4 ${
                            project.image === "plantation"
                              ? "bg-emerald-500/5 border-emerald-500 text-slate-400 dark:text-slate-300"
                              : project.image === "blood"
                              ? "bg-rose-500/5 border-rose-500 text-slate-400 dark:text-slate-300"
                              : project.image === "intern-ai"
                              ? "bg-purple-500/5 border-purple-500 text-slate-400 dark:text-slate-300"
                              : "bg-blue-500/5 border-blue-500 text-slate-400 dark:text-slate-300"
                          }`}>
                            <h5 className="font-bold flex items-center gap-1.5 mb-2 uppercase tracking-wider text-[11px] text-slate-500">
                              <Activity className="w-3.5 h-3.5 animate-pulse" />
                              Technical Case Study & Operations
                            </h5>
                            <p className="font-sans">
                              {project.longDescription}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-800/20 dark:border-slate-800" id={`projects-actions-${project.id}`}>
                    <div className="flex items-center gap-4">
                      <button
                        id={`project-expand-btn-${project.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleExpand(project.id);
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider transition-all hover:text-blue-500 ${
                          darkMode ? "text-slate-400" : "text-slate-600"
                        }`}
                      >
                        {isExpanded ? (
                          <>
                            <EyeOff className="w-4 h-4 text-rose-500" />
                            Hide Details
                          </>
                        ) : (
                          <>
                            <Eye className="w-4 h-4 text-blue-500" />
                            Case Study
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex items-center space-x-3" id={`projects-out-links-${project.id}`}>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          id={`project-github-link-${project.id}`}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={`p-2 rounded-lg transition-all ${
                            darkMode
                              ? "bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 hover:text-white"
                              : "bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 hover:text-slate-900"
                          }`}
                          title="Open Github repository"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
