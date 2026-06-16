import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, Calendar, ExternalLink, ShieldCheck, UploadCloud, Trash2, Check, FileText, AlertCircle, X, Maximize2, Cpu, Database, Code, Globe, Cloud, Shield, BarChart3 } from "lucide-react";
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

const getCertTheme = (id: string, darkMode: boolean) => {
  switch (id) {
    case "cert-1": // Java / Coursera - Duke University
      return {
        icon: <Award className="w-6 h-6 text-blue-550 transition-transform group-hover:rotate-6" />,
        badgeBg: darkMode ? "bg-blue-955/40 border border-blue-500/20 text-blue-400" : "bg-blue-50 border border-blue-100 text-blue-700",
        cardBg: darkMode ? "bg-slate-900 border-slate-800/60" : "bg-gradient-to-br from-blue-50/30 via-white to-slate-50 border-blue-100/70 shadow-sm",
        cardBorderHover: "hover:border-blue-550 hover:shadow-blue-500/5 hover:-translate-y-1",
        cardBgHover: darkMode ? "hover:bg-blue-950/20" : "hover:bg-blue-50/20",
        patternType: "academic",
        formatTag: "Duke Scholastic Plaque",
        dateColor: "text-blue-550",
        decor: (
          <div className="absolute top-0 right-0 w-24 h-24 pointer-events-none overflow-hidden opacity-10">
            <div className="absolute top-1.5 right-1.5 w-16 h-16 border-2 border-dashed border-blue-600 rounded-full flex items-center justify-center font-serif text-[8px] font-bold rotate-12">
              DUKE CERT
            </div>
          </div>
        ),
        // Lightbox layout style variables
        lightboxBg: "bg-blue-50/95 border-[16px] border-double border-blue-900 whitespace-normal text-slate-900 rounded-2xl p-6 sm:p-12 md:p-16 shadow-2xl relative w-full aspect-[1.414/1] flex flex-col justify-between overflow-hidden select-none",
        lightboxInBorder: "border-2 border-blue-900/20 pointer-events-none",
        lightboxInBorder2: "border border-blue-900/10 pointer-events-none",
        lightboxHeader: "text-blue-900",
        lightboxCrestBg: "bg-blue-100 border-4 border-blue-600/20 shadow-inner",
        lightboxCrestIcon: <Award className="w-8 h-8 text-blue-700 font-bold" />,
        lightboxName: "text-slate-900 font-serif",
        lightboxSubjectBorder: "border-y border-blue-900/20 py-1.5 px-4 font-mono text-blue-900",
        lightboxLineColor: "via-blue-800/40"
      };
    case "cert-2": // Oracle AI Foundations
      return {
        icon: <Cpu className="w-6 h-6 text-purple-500 transition-transform group-hover:scale-110" />,
        badgeBg: darkMode ? "bg-purple-950/40 border border-purple-500/20 text-purple-400" : "bg-purple-50 border border-purple-100 text-purple-700",
        cardBg: darkMode ? "bg-zinc-950/90 border-purple-905/30 shadow-[0_0_15px_rgba(168,85,247,0.06)]" : "bg-gradient-to-br from-purple-50/40 via-white to-slate-50 border-purple-200/50 shadow-sm",
        cardBorderHover: "hover:border-purple-500 hover:shadow-purple-550/10 hover:-translate-y-1",
        cardBgHover: darkMode ? "hover:bg-purple-950/25" : "hover:bg-purple-50/30",
        patternType: "cyber",
        formatTag: "Oracle Cyber Circuit",
        dateColor: "text-purple-500",
        decor: (
          <div className="absolute top-2 right-2 flex flex-col gap-0.5 pointer-events-none select-none font-mono text-[8px] opacity-25 text-purple-550">
            <span>[ SYSTEM_AI ]</span>
            <span>NODE_OK // LEVEL_1</span>
          </div>
        ),
        // Cybernetic modern dark theme lightbox
        lightboxBg: "bg-slate-950 border-[16px] border-double border-purple-900 whitespace-normal text-slate-100 rounded-2xl p-6 sm:p-12 md:p-16 shadow-2xl relative w-full aspect-[1.414/1] flex flex-col justify-between overflow-hidden select-none",
        lightboxInBorder: "border-2 border-purple-500/20 pointer-events-none",
        lightboxInBorder2: "border border-purple-500/10 pointer-events-none",
        lightboxHeader: "text-purple-400 font-mono tracking-widest",
        lightboxCrestBg: "bg-purple-900/30 border-4 border-purple-500/30 shadow-md",
        lightboxCrestIcon: <Cpu className="w-8 h-8 text-purple-400" />,
        lightboxName: "text-white font-sans drop-shadow-[0_0_10px_rgba(168,85,247,0.4)] font-extrabold",
        lightboxSubjectBorder: "border-y border-purple-500/30 py-1.5 px-4 font-mono text-purple-300",
        lightboxLineColor: "via-purple-500/30"
      };
    case "cert-3": // MySQL / IISc Bangalore
      return {
        icon: <Database className="w-6 h-6 text-rose-500 transition-transform group-hover:-translate-y-0.5" />,
        badgeBg: darkMode ? "bg-rose-950/40 border border-rose-500/20 text-rose-405" : "bg-rose-50 border border-rose-100 text-rose-700",
        cardBg: darkMode ? "bg-stone-900/90 border-rose-950/40 hover:border-rose-900/50" : "bg-gradient-to-br from-rose-50/40 via-white to-amber-50/20 border-rose-200/60 shadow-sm",
        cardBorderHover: "hover:border-rose-550 hover:shadow-rose-500/5 hover:-translate-y-1",
        cardBgHover: darkMode ? "hover:bg-rose-955/20" : "hover:bg-rose-50/20",
        patternType: "imperial",
        formatTag: "IISc Sovereign Scroll",
        dateColor: "text-rose-500",
        decor: (
          <div className="absolute top-2 right-2 border-2 border-rose-900/20 p-1 pointer-events-none rounded opacity-30">
            <div className="w-5 h-5 bg-rose-500/20 rounded-full" />
          </div>
        ),
        // Traditional burgundy Indian institute style layout
        lightboxBg: "bg-amber-50/95 border-[16px] border-double border-rose-900 whitespace-normal text-slate-900 rounded-2xl p-6 sm:p-12 md:p-16 shadow-2xl relative w-full aspect-[1.414/1] flex flex-col justify-between overflow-hidden select-none",
        lightboxInBorder: "border-2 border-rose-900/30 pointer-events-none",
        lightboxInBorder2: "border border-rose-900/15 pointer-events-none",
        lightboxHeader: "text-rose-900 font-serif tracking-widest",
        lightboxCrestBg: "bg-rose-100 border-4 border-rose-600/20 shadow-inner",
        lightboxCrestIcon: <Database className="w-8 h-8 text-rose-800" />,
        lightboxName: "text-slate-900 font-serif font-bold",
        lightboxSubjectBorder: "border-y border-rose-900/20 py-1.5 px-4 font-mono text-rose-900",
        lightboxLineColor: "via-rose-800/40"
      };
    case "cert-4": // Software Engineering / NPTEL (Sage / Emerald Tech)
      return {
        icon: <Code className="w-6 h-6 text-emerald-500 transition-transform group-hover:rotate-12" />,
        badgeBg: darkMode ? "bg-emerald-950/40 border border-emerald-500/20 text-emerald-400" : "bg-emerald-50 border border-emerald-100 text-emerald-700",
        cardBg: darkMode ? "bg-slate-900 border-emerald-955/35" : "bg-gradient-to-br from-emerald-50/35 via-white to-teal-50/10 border-emerald-150 shadow-sm",
        cardBorderHover: "hover:border-emerald-550 hover:shadow-emerald-500/5 hover:-translate-y-1",
        cardBgHover: darkMode ? "hover:bg-emerald-950/20" : "hover:bg-emerald-50/20",
        patternType: "emerald",
        formatTag: "NPTEL Emerald Block",
        dateColor: "text-emerald-500",
        decor: (
          <div className="absolute -right-3 -top-3 w-12 h-12 bg-emerald-500/10 rounded-full blur-sm pointer-events-none" />
        ),
        // Emerald scholastic theme
        lightboxBg: "bg-emerald-50/95 border-[16px] border-double border-emerald-800 whitespace-normal text-slate-900 rounded-2xl p-6 sm:p-12 md:p-16 shadow-2xl relative w-full aspect-[1.414/1] flex flex-col justify-between overflow-hidden select-none",
        lightboxInBorder: "border-2 border-emerald-800/20 pointer-events-none",
        lightboxInBorder2: "border border-emerald-800/10 pointer-events-none",
        lightboxHeader: "text-emerald-800 font-serif tracking-wider",
        lightboxCrestBg: "bg-emerald-100 border-4 border-emerald-600/20",
        lightboxCrestIcon: <Code className="w-8 h-8 text-emerald-700" />,
        lightboxName: "text-slate-900 font-serif",
        lightboxSubjectBorder: "border-y border-emerald-800/20 py-1.5 px-4 font-mono text-emerald-800",
        lightboxLineColor: "via-emerald-700/40"
      };
    case "cert-5": // Full Stack / Infosys Springboard (Teal Swiss)
      return {
        icon: <Globe className="w-6 h-6 text-teal-500 transition-transform group-hover:scale-110" />,
        badgeBg: darkMode ? "bg-teal-950/40 border border-teal-500/20 text-teal-400" : "bg-teal-50 border border-teal-100 text-teal-700",
        cardBg: darkMode ? "bg-neutral-900 border-teal-955/40 hover:border-teal-900/50" : "bg-gradient-to-br from-teal-50/30 via-white to-zinc-50 border-teal-150 shadow-sm",
        cardBorderHover: "hover:border-teal-500 hover:shadow-teal-500/5 hover:-translate-y-1",
        cardBgHover: darkMode ? "hover:bg-teal-955/15" : "hover:bg-teal-50/20",
        patternType: "swiss",
        formatTag: "Infosys Swiss Stripe",
        dateColor: "text-teal-600",
         decor: (
          <div className="absolute right-3 top-3 flex items-center justify-center pointer-events-none opacity-20 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-md border border-slate-300 dark:border-slate-700">
            <div className="space-y-0.5">
              <div className="w-5 h-0.5 bg-current" />
              <div className="w-5 h-0.5 bg-current" />
              <div className="w-5 h-0.5 bg-current" />
            </div>
          </div>
        ),
        // Modern high contrast tech layout
        lightboxBg: "bg-zinc-50 border-[16px] border-double border-zinc-850 whitespace-normal text-zinc-900 rounded-2xl p-6 sm:p-12 md:p-16 shadow-2xl relative w-full aspect-[1.414/1] flex flex-col justify-between overflow-hidden select-none",
        lightboxInBorder: "border-2 border-zinc-400 pointer-events-none",
        lightboxInBorder2: "border border-zinc-200 pointer-events-none",
        lightboxHeader: "text-zinc-805 font-mono tracking-widest",
        lightboxCrestBg: "bg-teal-50 border-4 border-teal-500/20 shadow-sm",
        lightboxCrestIcon: <Globe className="w-8 h-8 text-teal-600" />,
        lightboxName: "text-zinc-900 font-sans tracking-tight uppercase font-extrabold",
        lightboxSubjectBorder: "border-y-2 border-zinc-950 py-1.5 px-4 font-mono text-teal-700",
        lightboxLineColor: "via-zinc-400"
      };
    case "cert-6": // Azure AI Fundamentals
      return {
        icon: <Cloud className="w-6 h-6 text-sky-505 transition-transform group-hover:translate-x-0.5" />,
        badgeBg: darkMode ? "bg-sky-955/40 border border-sky-500/20 text-sky-400" : "bg-sky-50 border border-sky-100 text-sky-700",
        cardBg: darkMode ? "bg-slate-905 border-sky-955 hover:border-sky-850" : "bg-gradient-to-br from-sky-50 via-white to-blue-50/20 border-sky-150 shadow-sm",
        cardBorderHover: "hover:border-sky-500 hover:shadow-sky-500/5 hover:-translate-y-1",
        cardBgHover: darkMode ? "hover:bg-sky-950/15" : "hover:bg-sky-50/20",
        patternType: "cloud",
        formatTag: "Microsoft Cloud Core",
        dateColor: "text-sky-505",
        decor: (
          <div className="absolute top-1 right-2 pointer-events-none opacity-20">
            <div className="w-6 h-6 border-2 border-dashed border-sky-400 rounded-full animate-spin-slow" />
          </div>
        ),
        // Azure corporate modern template
        lightboxBg: "bg-sky-55 border-[16px] border-double border-sky-900 whitespace-normal text-slate-900 rounded-2xl p-6 sm:p-12 md:p-16 shadow-2xl relative w-full aspect-[1.414/1] flex flex-col justify-between overflow-hidden select-none",
        lightboxInBorder: "border-2 border-sky-900/20 pointer-events-none",
        lightboxInBorder2: "border border-sky-900/10 pointer-events-none",
        lightboxHeader: "text-sky-900 font-sans tracking-wider font-semibold",
        lightboxCrestBg: "bg-sky-100 border-4 border-sky-400",
        lightboxCrestIcon: <Cloud className="w-8 h-8 text-sky-700" />,
        lightboxName: "text-sky-950 font-sans font-bold",
        lightboxSubjectBorder: "border-y border-sky-900/25 py-1.5 px-4 font-mono text-sky-900",
        lightboxLineColor: "via-sky-850"
      };
    case "cert-7": // Cyber Security
      return {
        icon: <Shield className="w-6 h-6 text-red-500 transition-transform group-hover:scale-95" />,
        badgeBg: darkMode ? "bg-red-950/45 border border-red-500/20 text-red-400" : "bg-red-50 border border-red-100 text-red-700",
        cardBg: darkMode ? "bg-neutral-950 border-red-950/45 hover:border-red-900/50" : "bg-gradient-to-br from-slate-100 via-neutral-50 to-red-50/10 border-slate-350 shadow-sm",
        cardBorderHover: "hover:border-red-500 hover:shadow-red-500/5 hover:-translate-y-1",
        cardBgHover: darkMode ? "hover:bg-red-950/15" : "hover:bg-red-50/20",
        patternType: "shield",
        formatTag: "Federal Defense Slate",
        dateColor: "text-red-500",
        decor: (
          <div className="absolute right-2 top-2 w-2 h-2 rounded-full bg-red-500 animate-ping pointer-events-none" />
        ),
        // Dark defense style
        lightboxBg: "bg-neutral-900 border-[16px] border-double border-red-800 whitespace-normal text-neutral-100 rounded-2xl p-6 sm:p-12 md:p-16 shadow-2xl relative w-full aspect-[1.414/1] flex flex-col justify-between overflow-hidden select-none",
        lightboxInBorder: "border-2 border-red-900/40 pointer-events-none",
        lightboxInBorder2: "border border-red-900/20 pointer-events-none",
        lightboxHeader: "text-red-550 font-mono tracking-widest",
        lightboxCrestBg: "bg-red-950 border-4 border-red-500/40 shadow-inner",
        lightboxCrestIcon: <Shield className="w-8 h-8 text-red-550" />,
        lightboxName: "text-white font-mono uppercase tracking-wider font-extrabold",
        lightboxSubjectBorder: "border-y border-red-500/30 py-1.5 px-4 font-mono text-rose-400",
        lightboxLineColor: "via-red-500/25"
      };
    case "cert-8": // Power BI & Data Analytics
      return {
        icon: <BarChart3 className="w-6 h-6 text-amber-500 transition-transform group-hover:scale-110" />,
        badgeBg: darkMode ? "bg-amber-950/40 border border-amber-500/20 text-amber-400" : "bg-amber-50 border border-amber-100 text-amber-700",
        cardBg: darkMode ? "bg-stone-900 border-amber-955 hover:border-amber-700/65" : "bg-gradient-to-br from-amber-50/70 via-stone-50 to-orange-50/10 border-amber-250 shadow-sm",
        cardBorderHover: "hover:border-amber-500 hover:shadow-amber-500/5 hover:-translate-y-1",
        cardBgHover: darkMode ? "hover:bg-amber-950/15" : "hover:bg-amber-50/20",
        patternType: "gold",
        formatTag: "Sovereign Gilded Stamp",
        dateColor: "text-amber-500",
        decor: (
          <div className="absolute top-2 right-2 flex items-center gap-1 opacity-25 font-serif italic text-[10px] text-amber-600 font-bold pointer-events-none">
            <span>⚜</span>
            <span>Gilded Standard</span>
          </div>
        ),
        // Warm gold traditional scroll style
        lightboxBg: "bg-amber-50/95 border-[16px] border-double border-amber-800 whitespace-normal text-slate-105 rounded-2xl p-6 sm:p-12 md:p-16 shadow-2xl relative w-full aspect-[1.414/1] flex flex-col justify-between overflow-hidden select-none",
        lightboxInBorder: "border-2 border-amber-900/20 pointer-events-none",
        lightboxInBorder2: "border border-amber-900/10 pointer-events-none",
        lightboxHeader: "text-amber-905 font-serif tracking-widest",
        lightboxCrestBg: "bg-amber-100 border-4 border-amber-600/20 shadow-inner",
        lightboxCrestIcon: <BarChart3 className="w-8 h-8 text-amber-750" />,
        lightboxName: "text-slate-905 font-serif font-bold",
        lightboxSubjectBorder: "border-y border-amber-900/15 py-1.5 px-4 font-mono text-amber-900",
        lightboxLineColor: "via-amber-805/40"
      };
    default:
      return {
        icon: <Award className="w-6 h-6 text-blue-550 transition-transform" />,
        badgeBg: darkMode ? "bg-blue-955/40 border border-blue-500/20 text-blue-400" : "bg-blue-50 border border-blue-100 text-blue-755",
        cardBg: darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100",
        cardBorderHover: "hover:border-blue-500/50 hover:shadow-blue-500/5",
        cardBgHover: darkMode ? "hover:bg-blue-150" : "hover:bg-blue-50/10",
        patternType: "academic",
        formatTag: "Scholastic Traditional Plaque",
        dateColor: "text-blue-500",
        decor: null,
        lightboxBg: "bg-amber-50/95 border-[16px] border-double border-amber-800 whitespace-normal text-slate-955 rounded-2xl p-6 sm:p-12 md:p-16 shadow-2xl relative w-full aspect-[1.414/1] flex flex-col justify-between overflow-hidden select-none",
        lightboxInBorder: "border-2 border-amber-900/20 pointer-events-none",
        lightboxInBorder2: "border border-amber-900/10 pointer-events-none",
        lightboxHeader: "text-amber-900",
        lightboxCrestBg: "bg-amber-100 border-4 border-amber-600/20",
        lightboxCrestIcon: <Award className="w-8 h-8 text-amber-700" />,
        lightboxName: "text-slate-900",
        lightboxSubjectBorder: "border-y border-amber-805/10 py-1.5 px-4 font-mono text-amber-900",
        lightboxLineColor: "via-amber-805/40"
      };
  }
};

export default function Certifications({ darkMode }: CertificationsProps) {
  // Track which certification has its proof management active
  const [activeVerifyTray, setActiveVerifyTray] = useState<string | null>(null);

  // Track selected certificate for fullscreen lightbox
  const [selectedCert, setSelectedCert] = useState<{
    id: string;
    title: string;
    organization: string;
    date: string;
    proofUrl?: string;
    credentialUrl?: string;
  } | null>(null);

  // Zoom factor for uploaded JPG/PNG certificates
  const [zoomFactor, setZoomFactor] = useState<number>(1);

  const handleCloseLightbox = () => {
    setSelectedCert(null);
    setZoomFactor(1);
  };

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
        </div>        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="certifications-grid">
          {certificationsList.map((cert, index) => {
            const theme = getCertTheme(cert.id, darkMode);
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onDragOver={(e) => handleDragOver(e, cert.id)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, cert.id)}
                onClick={() => setSelectedCert({
                  id: cert.id,
                  title: cert.title,
                  organization: cert.organization,
                  date: cert.date,
                  proofUrl: proofs[cert.id]?.dataUrl,
                  credentialUrl: cert.credentialUrl
                })}
                className={`p-6 rounded-2xl border flex flex-col justify-between transition-all hover:shadow-lg group relative cursor-pointer overflow-hidden ${
                  dragOverId === cert.id
                    ? "border-blue-550 ring-2 ring-blue-500/20"
                    : theme.cardBg + " " + theme.cardBorderHover + " " + theme.cardBgHover
                }`}
                id={`cert-card-${cert.id}`}
              >
                {/* Background Decor Flourish representing custom theme */}
                {theme.decor}

                <div className="relative z-10">
                  {/* Visual Icon Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 max-w-max rounded-xl transition-all ${theme.badgeBg}`} id={`cert-badge-frame-${cert.id}`}>
                      {theme.icon}
                    </div>
                    
                    {proofs[cert.id] ? (
                      <span className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shadow-sm">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500/10" />
                        Verified
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono tracking-wider font-semibold opacity-60 uppercase text-slate-400">
                        {theme.formatTag}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h4 className={`font-sans font-bold text-sm sm:text-base leading-snug mb-1 transition-colors flex items-center gap-1.5 ${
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
                      className="overflow-hidden mb-4 mt-2 relative z-10"
                      onClick={(e) => e.stopPropagation()}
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
                              <span>Verification Proof</span>
                              <button onClick={(e) => { e.stopPropagation(); removeProof(cert.id); }} className="text-rose-550 hover:text-rose-500 p-1">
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
                              <div className="mt-2 rounded overflow-hidden border border-slate-200 dark:border-slate-800 max-h-32 flex items-center justify-center bg-slate-100 dark:bg-slate-850 cursor-pointer relative group/img"
                                onClick={() => setSelectedCert({
                                  id: cert.id,
                                  title: cert.title,
                                  organization: cert.organization,
                                  date: cert.date,
                                  proofUrl: proofs[cert.id].dataUrl
                                })}
                              >
                                <img src={proofs[cert.id].dataUrl} className="max-h-32 object-contain" alt="Cert preview" referrerPolicy="no-referrer" />
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/img:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[10px] font-bold gap-1">
                                  <Maximize2 className="w-4 h-4 text-white" />
                                  <span>Preview Fullscreen</span>
                                </div>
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
                              Drag & drop or <span className="text-blue-500 underline">browse</span> certificate
                            </span>
                          </label>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Plaque Footer & Date */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-800/10 dark:border-slate-800 text-[11px] font-mono relative z-10" id={`cert-meta-${cert.id}`}>
                  <span className={`flex items-center gap-1.5 font-semibold ${theme.dateColor || "text-slate-400"}`}>
                    <Calendar className="w-3.5 h-3.5" />
                    {cert.date}
                  </span>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-blue-550 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-1 group-hover:translate-x-0">
                      <Maximize2 className="w-3 h-3 text-blue-500" />
                      View Certificate
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleVerifyTray(cert.id);
                      }}
                      className={`flex items-center gap-1 font-bold transition-all px-2 py-0.5 rounded cursor-pointer ${
                        proofs[cert.id]
                          ? "text-emerald-500 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/10"
                          : "text-blue-505 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/10"
                      }`}
                      title={proofs[cert.id] ? "Click to view uploaded certificate" : "Click to upload authenticity proof"}
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" />
                      {proofs[cert.id] ? "View Doc" : "Verify"}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Lightbox for Full Screen Certificate view */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-3 sm:p-5 md:p-8 cursor-default"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseLightbox}
            >
              {/* Close Button */}
              <button
                onClick={handleCloseLightbox}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 hover:scale-105 transition-all text-white z-50 cursor-pointer animate-fade-in"
                id="close-lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              <motion.div
                className="relative max-w-5xl md:max-w-6xl w-full max-h-[94vh] flex flex-col items-center justify-center p-1 sm:p-2"
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                transition={{ type: "spring", damping: 28, stiffness: 280 }}
                onClick={(e) => e.stopPropagation()}
              >
                {selectedCert.proofUrl ? (
                  /* Render the uploaded document in high fidelity fullscreen with multi-zoom support */
                  <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden p-3 sm:p-5 shadow-2xl flex flex-col max-h-[90vh] w-full">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 mb-4 shrink-0">
                      <div>
                        <h4 className="text-white font-bold text-sm sm:text-base leading-snug line-clamp-1">{selectedCert.title}</h4>
                        <p className="text-xs text-slate-400 font-mono mt-0.5">{selectedCert.organization} • {selectedCert.date}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {selectedCert.credentialUrl && (
                          <a
                            href={selectedCert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 hover:bg-blue-500/20 transition-all cursor-pointer"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Official Link
                          </a>
                        )}
                        <span className="text-[10px] font-mono tracking-wider uppercase bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 px-2.5 py-1 rounded-full">
                          Verified Proof
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex-1 overflow-hidden flex flex-col items-center justify-center bg-slate-950/70 rounded-2xl p-4 min-h-[350px] md:min-h-[460px] relative">
                      {/* Image viewport */}
                      <div className="overflow-auto w-full max-h-[62vh] md:max-h-[68vh] p-2 flex items-center justify-center scrollbar-thin scrollbar-thumb-slate-800">
                        <motion.img
                          animate={{ scale: zoomFactor }}
                          transition={{ type: "spring", stiffness: 180, damping: 25 }}
                          src={selectedCert.proofUrl}
                          alt={`${selectedCert.title}`}
                          className="max-h-[58vh] md:max-h-[64vh] max-w-full w-auto h-auto object-contain shadow-2xl rounded-lg origin-center select-none cursor-zoom-in"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      
                      {/* Premium Dynamic Zoom Overlay HUD */}
                      <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-xl p-1.5 shadow-2xl z-20">
                        <button
                          onClick={() => setZoomFactor(prev => Math.max(0.75, prev - 0.25))}
                          disabled={zoomFactor <= 0.75}
                          className="p-1 px-2.5 rounded bg-slate-800 text-white font-black hover:bg-slate-700 transition-colors cursor-pointer text-xs disabled:opacity-40"
                          title="Zoom Out"
                        >
                          -
                        </button>
                        <span className="text-[10px] sm:text-xs font-mono px-1.5 min-w-[50px] text-center text-slate-350">
                          {Math.round(zoomFactor * 100)}%
                        </span>
                        <button
                          onClick={() => setZoomFactor(prev => Math.min(3, prev + 0.25))}
                          disabled={zoomFactor >= 3}
                          className="p-1 px-2.5 rounded bg-slate-800 text-white font-black hover:bg-slate-700 transition-colors cursor-pointer text-xs disabled:opacity-40"
                          title="Zoom In"
                        >
                          +
                        </button>
                        <div className="h-4 w-[1px] bg-slate-800 mx-1" />
                        <button
                          onClick={() => setZoomFactor(1)}
                          className="p-1 px-2 rounded bg-blue-600/20 text-blue-405 hover:bg-blue-600/35 transition-colors text-[10px] font-bold cursor-pointer"
                          title="Reset to Fit Viewport"
                        >
                          Reset
                        </button>
                      </div>
                    </div>
                    
                    <div className="mt-4 text-center text-[10.5px] text-slate-500 font-mono shrink-0">
                      Use zoom metrics or double click. Drag to scroll. Click outside to dismiss.
                    </div>
                  </div>
                ) : (() => {
                  const theme = getCertTheme(selectedCert.id, darkMode);
                  return (
                    /* Render a beautiful, professional, high-end certified diploma mockup matching current cert theme */
                    <div className={`${theme.lightboxBg.replace("p-6 sm:p-12 md:p-16", "p-6 sm:p-14 md:p-20").replace("aspect-[1.414/1]", "aspect-auto md:aspect-[1.414/1] min-h-[550px] md:min-h-[620px]")} flex flex-col justify-between`} id="digital-certificate-lightbox">
                      {/* Interwoven borders */}
                      <div className={`absolute top-3 left-3 right-3 bottom-3 ${theme.lightboxInBorder}`} />
                      <div className={`absolute top-5 left-5 right-5 bottom-5 ${theme.lightboxInBorder2}`} />
                      
                      {/* Classical Crest / Header */}
                      <div className="flex flex-col items-center text-center mt-2">
                        <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mb-3 ${theme.lightboxCrestBg}`}>
                          {theme.lightboxCrestIcon}
                        </div>
                        <h5 className={`font-serif uppercase tracking-[0.25em] text-xs sm:text-sm font-extrabold ${theme.lightboxHeader}`}>Certificate of Completion</h5>
                        <div className={`w-36 h-[2px] bg-gradient-to-r from-transparent ${theme.lightboxLineColor} to-transparent my-2`} />
                      </div>

                      {/* Main Body */}
                      <div className="my-4 text-center">
                        <p className="font-serif italic text-xs sm:text-sm opacity-75">This credential certifies that the academic candidate</p>
                        <h3 className={`font-sans font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight my-4 sm:my-6 px-4 drop-shadow-md ${theme.lightboxName}`}>
                          Vishnupriya Yalamsetti
                        </h3>
                        <p className="font-serif italic text-xs sm:text-sm opacity-75">has successfully achieved and met all proficiency requirements for</p>
                        
                        {/* Certified Subject - Huge and legible */}
                        <h4 className={`font-sans font-black text-base sm:text-xl md:text-2xl lg:text-3xl my-5 sm:my-8 max-w-3xl mx-auto tracking-normal leading-snug uppercase py-2 px-6 font-mono border-y-2 select-text ${theme.lightboxSubjectBorder}`}>
                          {selectedCert.title}
                        </h4>

                        <p className="font-serif text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto opacity-80 my-3 sm:my-5">
                          Issued and verified under academic and technical criteria prescribed by <strong className="font-sans text-sm">{selectedCert.organization}</strong>.
                        </p>
                      </div>

                      {/* Signatures Row */}
                      <div className="grid grid-cols-2 gap-8 sm:gap-16 mt-6 sm:mt-10 max-w-2xl mx-auto w-full text-center text-xs sm:text-sm font-sans opacity-95">
                        <div className="flex flex-col items-center">
                          <span className="font-serif italic font-bold mb-0.5 text-xs sm:text-base">{selectedCert.organization}</span>
                          <div className="w-28 sm:w-40 h-[1.5px] bg-current opacity-40 my-1.5" />
                          <span className="text-[9px] sm:text-[10px] uppercase tracking-widest font-mono opacity-80">AUTHORIZED AUTHORITY</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <span className="font-bold font-mono mb-0.5 text-xs sm:text-base">{selectedCert.date}</span>
                          <div className="w-28 sm:w-40 h-[1.5px] bg-current opacity-40 my-1.5" />
                          <span className="text-[9px] sm:text-[10px] uppercase tracking-widest font-mono opacity-80">DATE OF ISSUANCE</span>
                        </div>
                      </div>

                      {/* Watermark security hash and verification link */}
                      <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between pointer-events-auto relative z-20">
                        {selectedCert.credentialUrl ? (
                          <a
                            href={selectedCert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 font-sans font-bold hover:underline cursor-pointer text-blue-600 dark:text-blue-400 text-[10px] md:text-xs"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Official Verification Link
                          </a>
                        ) : (
                          <div />
                        )}
                        <span className="font-mono opacity-50 text-[8px] sm:text-[9.5px]">
                          SECURE ID: {selectedCert.id.toUpperCase()}-PLATINUM-VERIFIED
                        </span>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
