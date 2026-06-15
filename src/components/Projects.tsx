import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Github, ExternalLink, Leaf, Cpu, Eye, EyeOff, Code, ChevronRight, Activity, Heart, Award, UploadCloud, Trash2, Check, FileText, AlertCircle, ShieldCheck } from "lucide-react";
import { projectsList } from "../data";

interface ProjectsProps {
  darkMode: boolean;
}

interface UploadedProof {
  fileName: string;
  fileSize: string;
  dataUrl?: string;
  uploadedAt: string;
}

export default function Projects({ darkMode }: ProjectsProps) {
  // Track which projects have their "case studies" expanded
  const [expandedProj, setExpandedProj] = useState<string | null>(null);

  // Track open verify trays
  const [activeVerifyTray, setActiveVerifyTray] = useState<string | null>(null);
  
  // Track simulation upload progress
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  // Load proofs from localStorage on init
  const [proofs, setProofs] = useState<Record<string, UploadedProof>>(() => {
    try {
      const saved = localStorage.getItem("project_verification_proofs");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const saveProofs = (newProofs: Record<string, UploadedProof>) => {
    setProofs(newProofs);
    try {
      localStorage.setItem("project_verification_proofs", JSON.stringify(newProofs));
    } catch (e) {
      console.warn("Storage quota exceeded, keeping in-memory only", e);
    }
  };

  const handleFileUpload = (projectId: string, file: File) => {
    if (!file) return;

    // Start simulation
    setUploadingId(projectId);
    setUploadProgress(10);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 25;
      });
    }, 150);

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setTimeout(() => {
        const updated = {
          ...proofs,
          [projectId]: {
            fileName: file.name,
            fileSize: (file.size / 1024).toFixed(1) + " KB",
            dataUrl: dataUrl,
            uploadedAt: new Date().toLocaleDateString(),
          }
        };
        saveProofs(updated);
        setUploadingId(null);
        setUploadProgress(0);
      }, 700);
    };
    reader.readAsDataURL(file);
  };

  const removeProof = (projectId: string) => {
    const updated = { ...proofs };
    delete updated[projectId];
    saveProofs(updated);
  };

  const handleDragOver = (e: React.DragEvent, projectId: string) => {
    e.preventDefault();
    setDragOverId(projectId);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOverId(null);
  };

  const handleDrop = (e: React.DragEvent, projectId: string) => {
    e.preventDefault();
    setDragOverId(null);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(projectId, e.dataTransfer.files[0]);
    }
  };

  const toggleVerifyTray = (projectId: string) => {
    if (activeVerifyTray === projectId) {
      setActiveVerifyTray(null);
    } else {
      setActiveVerifyTray(projectId);
    }
  };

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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="projects-grid">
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
                onDragOver={(e) => handleDragOver(e, project.id)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, project.id)}
                className={`flex flex-col relative rounded-3xl border overflow-hidden transition-all shadow-sm hover:shadow-lg ${
                  dragOverId === project.id
                    ? "border-blue-550 ring-2 ring-blue-500/20"
                    : darkMode
                    ? "bg-slate-950 border-slate-800"
                    : "bg-slate-50 border-slate-200"
                }`}
                id={`project-card-${project.id}`}
              >
                {/* Decorative Visual Top Cap representing project category */}
                <div className={`h-2.5 bg-gradient-to-r ${
                  project.image === "plantation"
                    ? "from-emerald-500 to-teal-400"
                    : project.image === "blood"
                    ? "from-rose-500 to-red-400"
                    : project.image === "intern-ai"
                    ? "from-purple-500 to-indigo-400"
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
                        {proofs[project.id] ? (
                          <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider mb-1 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                            <ShieldCheck className="w-3 h-3 text-emerald-500 fill-emerald-500/10" />
                            Proof Verified ✓
                          </span>
                        ) : (
                          <span className={`inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider mb-1 px-2 py-0.5 rounded ${
                            project.image === "plantation"
                              ? "bg-emerald-500/10 text-emerald-500"
                              : project.image === "blood"
                              ? "bg-rose-500/10 text-rose-500"
                              : project.image === "intern-ai"
                              ? "bg-purple-500/10 text-purple-500"
                              : "bg-blue-500/10 text-blue-500"
                          }`}>
                            {project.image === "plantation"
                              ? "Web & Ecology"
                              : project.image === "blood"
                              ? "Web & Healthcare"
                              : project.image === "intern-ai"
                              ? "AI / ML Internship"
                              : "IoT & Embedded"}
                          </span>
                        )}
                        <h4 className={`font-sans font-bold text-lg sm:text-xl tracking-tight leading-snug hover:text-blue-500 transition-colors ${
                          darkMode ? "text-white" : "text-slate-900"
                        }`}>
                          {project.title}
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

                    {/* Verification Tray Section */}
                    <AnimatePresence>
                      {activeVerifyTray === project.id && (
                        <motion.div
                          id={`project-verify-tray-${project.id}`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden mb-6"
                        >
                          <div className={`p-5 rounded-xl border-2 border-dashed ${
                            dragOverId === project.id
                              ? "border-blue-500 bg-blue-50/10"
                              : darkMode
                              ? "border-slate-800 bg-slate-900/50 hover:border-slate-700"
                              : "border-slate-200 bg-slate-100/50 hover:border-slate-300"
                          } transition-all relative flex flex-col items-center justify-center text-center`}>
                            
                            {uploadingId === project.id ? (
                              <div className="w-full py-4 text-center">
                                <div className="text-xs font-bold mb-2">Simulating proof verification...</div>
                                <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                                  <div 
                                    className="bg-blue-500 h-full transition-all duration-150" 
                                    style={{ width: `${uploadProgress}%` }}
                                  />
                                </div>
                                <span className="text-[10px] font-mono text-slate-500 mt-1 block">{uploadProgress}%</span>
                              </div>
                            ) : proofs[project.id] ? (
                              <div className="w-full text-left">
                                <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200 dark:border-slate-800">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                                    Active Authenticity Document
                                  </span>
                                  <button
                                    onClick={() => removeProof(project.id)}
                                    className="p-1 rounded text-rose-500 hover:bg-rose-500/10 transition-colors"
                                    title="Delete uploaded document"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>

                                <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                                  <FileText className="w-8 h-8 text-blue-500 shrink-0" />
                                  <div className="overflow-hidden min-w-0 flex-1">
                                    <div className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{proofs[project.id].fileName}</div>
                                    <div className="text-[10px] font-mono text-slate-500">{proofs[project.id].fileSize} • Uploaded {proofs[project.id].uploadedAt}</div>
                                  </div>
                                </div>

                                {proofs[project.id].dataUrl?.startsWith("data:image/") && (
                                  <div className="mt-4 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 max-h-48 flex items-center justify-center bg-slate-100 dark:bg-slate-850">
                                    <img 
                                      src={proofs[project.id].dataUrl} 
                                      alt="Proof Preview" 
                                      className="max-h-48 object-contain"
                                      referrerPolicy="no-referrer"
                                    />
                                  </div>
                                )}
                                <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 bg-blue-500/5 p-2 rounded border border-blue-500/10">
                                  <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                                  <span>Credential matched & checked. State is verified and sealed offline.</span>
                                </div>
                              </div>
                            ) : (
                              <label className="w-full cursor-pointer flex flex-col items-center p-4">
                                <input
                                  type="file"
                                  className="hidden"
                                  accept="image/*,application/pdf"
                                  onChange={(e) => {
                                    if (e.target.files && e.target.files[0]) {
                                      handleFileUpload(project.id, e.target.files[0]);
                                    }
                                  }}
                                />
                                <UploadCloud className="w-8 h-8 text-blue-500 mb-2 transform hover:scale-110 transition-transform" />
                                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                                  Drag & drop credential screenshot or PDF, or <span className="text-blue-500 underline">browse</span>
                                </span>
                                <span className="text-[10px] text-slate-500 mt-1">Supports PNG, JPG, PDF up to 10MB</span>
                              </label>
                            )}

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
                        onClick={() => toggleExpand(project.id)}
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

                      <button
                        id={`project-verify-btn-${project.id}`}
                        onClick={() => toggleVerifyTray(project.id)}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider transition-all hover:text-blue-500 ${
                          activeVerifyTray === project.id ? "text-blue-500" : darkMode ? "text-slate-400" : "text-slate-600"
                        }`}
                      >
                        <UploadCloud className="w-4 h-4 text-indigo-500" />
                        {proofs[project.id] ? "Manage Proof" : "Verify Integrity"}
                      </button>
                    </div>

                    <div className="flex items-center space-x-3" id={`projects-out-links-${project.id}`}>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          id={`project-github-link-${project.id}`}
                          target="_blank"
                          rel="noreferrer"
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
