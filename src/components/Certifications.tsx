import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, Calendar, ExternalLink, ShieldCheck, UploadCloud, Trash2, Check, FileText, AlertCircle, X } from "lucide-react";
import { certificationsList } from "../data";

interface CertificationsProps {
  darkMode: boolean;
}

interface UploadedProof {
  fileName: string;
  fileSize: string;
  dataUrl?: string;
  uploadedAt: string;
}

export default function Certifications({ darkMode }: CertificationsProps) {
  // Track which certification has its proof management active
  const [activeVerifyTray, setActiveVerifyTray] = useState<string | null>(null);

  // Track upload/verification simulation metrics
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  // Load proofs from localStorage on init
  const [proofs, setProofs] = useState<Record<string, UploadedProof>>(() => {
    try {
      const saved = localStorage.getItem("cert_verification_proofs");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const saveProofs = (newProofs: Record<string, UploadedProof>) => {
    setProofs(newProofs);
    try {
      localStorage.setItem("cert_verification_proofs", JSON.stringify(newProofs));
    } catch (e) {
      console.warn("Storage quota exceeded, keeping in-memory only", e);
    }
  };

  const handleFileUpload = (certId: string, file: File) => {
    if (!file) return;

    setUploadingId(certId);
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
          [certId]: {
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

  const removeProof = (certId: string) => {
    const updated = { ...proofs };
    delete updated[certId];
    saveProofs(updated);
  };

  const handleDragOver = (e: React.DragEvent, certId: string) => {
    e.preventDefault();
    setDragOverId(certId);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOverId(null);
  };

  const handleDrop = (e: React.DragEvent, certId: string) => {
    e.preventDefault();
    setDragOverId(null);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(certId, e.dataTransfer.files[0]);
    }
  };

  const toggleVerifyTray = (certId: string) => {
    if (activeVerifyTray === certId) {
      setActiveVerifyTray(null);
    } else {
      setActiveVerifyTray(certId);
    }
  };

  return (
    <section
      id="certifications"
      className={`py-20 transition-colors duration-300 relative ${
        darkMode ? "bg-slate-950 text-white" : "bg-blue-50/20 text-slate-800"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="certifications-container">
        {/* Section Header */}
        <div className="text-center mb-16" id="certifications-header">
          <h2 className="text-xs uppercase tracking-widest text-blue-500 font-bold mb-2">
            Credentials
          </h2>
          <h3 className={`font-sans font-extrabold text-3xl sm:text-4xl tracking-tight ${
            darkMode ? "text-white" : "text-slate-900"
          }`}>
            Certifications & Training
          </h3>
          <div className="w-12 h-1 bg-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="certifications-grid">
          {certificationsList.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onDragOver={(e) => handleDragOver(e, cert.id)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, cert.id)}
              className={`p-6 rounded-2xl border flex flex-col justify-between transition-all hover:shadow-lg group relative ${
                dragOverId === cert.id
                  ? "border-blue-500 ring-2 ring-blue-500/20"
                  : darkMode
                  ? "bg-slate-900 border-slate-800 hover:border-blue-500/40"
                  : "bg-white border-slate-100 hover:border-blue-200 shadow-sm"
              }`}
              id={`cert-card-${cert.id}`}
            >
              <div>
                {/* Visual Icon Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 max-w-max rounded-xl transition-colors ${
                    darkMode ? "bg-blue-950/60 text-blue-400 group-hover:bg-blue-900/60" : "bg-blue-50 text-blue-600 group-hover:bg-blue-100"
                  }`} id={`cert-badge-frame-${cert.id}`}>
                    <Award className="w-6 h-6 transition-transform group-hover:rotate-6" />
                  </div>
                  
                  {proofs[cert.id] && (
                    <span className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500/10" />
                      Proof Attached
                    </span>
                  )}
                </div>

                {/* Title */}
                <h4 className={`font-sans font-bold text-sm sm:text-base leading-snug mb-2 transition-colors ${
                  darkMode ? "text-slate-100 group-hover:text-blue-400" : "text-slate-900 group-hover:text-blue-600"
                }`} id={`cert-title-${cert.id}`}>
                  {cert.title}
                </h4>

                {/* Issuing Org */}
                <p className="font-sans text-xs font-semibold text-slate-500 mb-4" id={`cert-org-${cert.id}`}>
                  {cert.organization}
                </p>
              </div>

              {/* Expansible Verification Area inside Card */}
              <AnimatePresence>
                {activeVerifyTray === cert.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden mb-4 mt-2"
                  >
                    <div className={`p-4 rounded-xl border-2 border-dashed text-center flex flex-col items-center justify-center relative ${
                      darkMode ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"
                    }`}>
                      {uploadingId === cert.id ? (
                        <div className="w-full py-2">
                          <div className="text-[10px] font-bold mb-1">Verifying...</div>
                          <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-blue-500 h-full" style={{ width: `${uploadProgress}%` }} />
                          </div>
                        </div>
                      ) : proofs[cert.id] ? (
                        <div className="w-full text-left">
                          <div className="flex items-center justify-between mb-2 pb-1 border-b border-slate-200 dark:border-slate-800 text-[9px] font-bold uppercase text-slate-400">
                            <span>Verification Proof File</span>
                            <button onClick={() => removeProof(cert.id)} className="text-rose-500">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-2 rounded border border-slate-200 dark:border-slate-800">
                            <FileText className="w-6 h-6 text-indigo-500 shrink-0" />
                            <div className="overflow-hidden min-w-0 flex-1 text-[10px]">
                              <div className="font-bold text-slate-800 dark:text-slate-200 truncate">{proofs[cert.id].fileName}</div>
                              <div className="text-slate-500">{proofs[cert.id].fileSize}</div>
                            </div>
                          </div>
                          {proofs[cert.id].dataUrl?.startsWith("data:image/") && (
                            <div className="mt-2 rounded overflow-hidden border border-slate-200 dark:border-slate-800 max-h-32 flex items-center justify-center bg-slate-100 dark:bg-slate-850">
                              <img src={proofs[cert.id].dataUrl} className="max-h-32 object-contain" alt="Cert preview" referrerPolicy="no-referrer" />
                            </div>
                          )}
                        </div>
                      ) : (
                        <label className="w-full cursor-pointer flex flex-col items-center p-2">
                          <input
                            type="file"
                            className="hidden"
                            accept="image/*,application/pdf"
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                handleFileUpload(cert.id, e.target.files[0]);
                              }
                            }}
                          />
                          <UploadCloud className="w-6 h-6 text-blue-500 mb-1" />
                          <span className="text-[10px] font-bold text-slate-700 dark:text-slate-350">
                            Drag & drop or <span className="text-blue-500 underline">browse</span> certificate proof
                          </span>
                        </label>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Plaque Footer & Date */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800/20 dark:border-slate-800 text-[11px] font-mono" id={`cert-meta-${cert.id}`}>
                <span className="flex items-center gap-1.5 text-slate-400">
                  <Calendar className="w-3.5 h-3.5" />
                  {cert.date}
                </span>

                <button
                  type="button"
                  onClick={() => toggleVerifyTray(cert.id)}
                  className={`flex items-center gap-1 font-bold transition-all px-2 py-0.5 rounded ${
                    proofs[cert.id]
                      ? "text-emerald-500 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/10"
                      : "text-blue-500 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/10"
                  }`}
                  title={proofs[cert.id] ? "Click to view uploaded certificate" : "Click to upload authenticity proof"}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {proofs[cert.id] ? "View Doc" : "Verify"}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
