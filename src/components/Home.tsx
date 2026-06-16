import React, { useState } from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Mail, ArrowRight, Download, Sparkles, Cpu, Code, Camera, Trash2 } from "lucide-react";
import { personalInfo } from "../data";
// @ts-ignore
import profilePhoto from "../assets/images/profile_photo_clear_1781584593928.jpg";

interface HomeProps {
  darkMode: boolean;
}

export default function Home({ darkMode }: HomeProps) {
  const [customPhoto, setCustomPhoto] = useState<string | null>(() => {
    try {
      return localStorage.getItem("custom_profile_photo");
    } catch {
      return null;
    }
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setCustomPhoto(dataUrl);
      try {
        localStorage.setItem("custom_profile_photo", dataUrl);
      } catch (err) {
        console.warn("Storage quota exceeded", err);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResetPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setCustomPhoto(null);
    try {
      localStorage.removeItem("custom_profile_photo");
    } catch (err) {
      console.warn("Error removing custom photo", err);
    }
  };

  const handleScrollToContact = () => {
    const contactElem = document.getElementById("contact");
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToResume = () => {
    const resumeElem = document.getElementById("resume");
    if (resumeElem) {
      resumeElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className={`min-h-screen flex items-center pt-24 pb-16 transition-colors duration-300 relative overflow-hidden ${
        darkMode ? "bg-slate-950 text-white" : "bg-gradient-to-br from-blue-50/50 via-white to-slate-50 text-slate-800"
      }`}
    >
      {/* Absolute Decorative Blobs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full" id="home-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="home-grid">
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left" id="home-text-col">
            {/* Greeting Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              id="greeting-badge-container"
            >
              <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider ${
                darkMode ? "bg-blue-950/60 text-blue-400 border border-blue-900/40" : "bg-blue-50 text-blue-700 border border-blue-100"
              }`} id="greeting-badge">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                Welcome to my Portfolio
              </span>
            </motion.div>

            {/* Main Display Title */}
            <div id="hero-title-group">
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className={`font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none mb-3 ${
                  darkMode ? "text-white" : "text-slate-900"
                }`}
                id="hero-greeting"
              >
                Hi, I'm
              </motion.h1>
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-sans font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-500 bg-clip-text text-transparent"
                id="hero-name"
              >
                {personalInfo.name}
              </motion.h1>
            </div>

            {/* Static Role Banner Container */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="flex flex-wrap gap-2 sm:gap-3"
              id="role-badges-container"
            >
              {personalInfo.roles.map((role, rIdx) => (
                <span
                  key={role}
                  id={`hero-role-badge-${rIdx}`}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    rIdx === 0
                      ? darkMode
                        ? "bg-blue-900/30 text-blue-300 border border-blue-800/20"
                        : "bg-blue-100/80 text-blue-700"
                      : rIdx === 1
                      ? darkMode
                        ? "bg-indigo-900/30 text-indigo-300 border border-indigo-800/20"
                        : "bg-indigo-100/80 text-indigo-700"
                      : darkMode
                      ? "bg-cyan-900/30 text-cyan-300 border border-cyan-800/20"
                      : "bg-cyan-100/80 text-cyan-700"
                  }`}
                >
                  {rIdx === 0 && <Code className="w-3.5 h-3.5" />}
                  {rIdx === 1 && <Sparkles className="w-3.5 h-3.5" />}
                  {rIdx === 2 && <Cpu className="w-3.5 h-3.5" />}
                  {role}
                </span>
              ))}
            </motion.div>

            {/* Tagline text block */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className={`font-sans text-base sm:text-lg lg:text-xl max-w-xl leading-relaxed ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
              id="hero-tagline"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* Interactive Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row sm:items-center gap-4"
              id="hero-cta-buttons"
            >
              <button
                id="cta-contact-btn"
                onClick={handleScrollToContact}
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-sans font-semibold text-sm px-6 py-3.5 rounded-xl transition-all hover:opacity-90 shadow-lg hover:shadow-blue-500/20 group"
              >
                Let's Connect
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                id="cta-download-resume-btn"
                onClick={handleScrollToResume}
                className={`inline-flex items-center justify-center gap-2 border font-sans font-semibold text-sm px-6 py-3.5 rounded-xl transition-all ${
                  darkMode
                    ? "border-slate-800 bg-slate-900 hover:bg-slate-800 text-white"
                    : "border-slate-300 bg-white hover:bg-slate-50 text-slate-700"
                }`}
              >
                View & Download Resume
                <Download className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Social media connections */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex items-center space-x-4 pt-4"
              id="hero-social-links"
            >
              <a
                href={personalInfo.linkedin}
                id="hero-social-linkedin"
                target="_blank"
                rel="noreferrer"
                className={`p-3 rounded-xl transition-all transform hover:scale-110 hover:-translate-y-1 ${
                  darkMode ? "bg-slate-900 hover:bg-blue-900/30 text-slate-300 hover:text-blue-400" : "bg-white border border-slate-200 hover:bg-blue-50 text-slate-600 hover:text-blue-600"
                }`}
                title="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>

              <a
                href={personalInfo.github}
                id="hero-social-github"
                target="_blank"
                rel="noreferrer"
                className={`p-3 rounded-xl transition-all transform hover:scale-110 hover:-translate-y-1 ${
                  darkMode ? "bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white" : "bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 hover:text-slate-900"
                }`}
                title="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                id="hero-social-email"
                className={`p-3 rounded-xl transition-all transform hover:scale-110 hover:-translate-y-1 ${
                  darkMode ? "bg-slate-900 hover:bg-red-950/30 text-slate-300 hover:text-red-400" : "bg-white border border-slate-200 hover:bg-red-50 text-slate-600 hover:text-red-500"
                }`}
                title="Send Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </motion.div>
          </div>

          {/* Right Image / Graphic Placeholder Column */}
          <div className="lg:col-span-5 flex justify-center" id="home-graphic-col">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96"
              id="avatar-graphic-container"
            >
              {/* Spinning gradient outer ring */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-500 rounded-[30%/45%] animate-spin-slow opacity-80" style={{ animationDuration: "12s" }} />

              {/* Inner container to crop to nice border */}
              <div className={`absolute inset-3 rounded-[30%/45%] overflow-hidden flex flex-col items-center justify-center p-6 text-center ${
                darkMode ? "bg-slate-900" : "bg-white"
              }`} id="avatar-cropped-frame">
                {/* Visual Avatar with beautiful generated profile photo or custom uploaded photo */}
                <div className="relative group w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-indigo-200 shadow-md transform hover:scale-105 transition-transform flex-shrink-0 bg-slate-100 cursor-pointer">
                  <img
                    src={customPhoto || profilePhoto}
                    alt="Vishnu Priya Yalamsetti"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Photo Edit Overlay */}
                  <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center cursor-pointer text-white">
                    <Camera className="w-5 h-5 sm:w-6 sm:h-6 mb-1 text-slate-200 animate-pulse" />
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-100">Upload New</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>

                  {/* Reset/Discard Photo Button (if custom photo is present) */}
                  {customPhoto && (
                    <button
                      type="button"
                      onClick={handleResetPhoto}
                      title="Reset to original photo"
                      className="absolute bottom-1 right-1 p-1 bg-rose-600 hover:bg-rose-700 text-white rounded-full shadow transition-colors z-20"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <h4 className={`font-sans font-bold text-base sm:text-lg tracking-tight mb-1 ${
                  darkMode ? "text-white" : "text-slate-900"
                }`}>
                  Vishnu Priya Yalamsetti
                </h4>
                <p className="font-mono text-xs text-blue-500 font-medium tracking-wide">
                  Final Year B.Tech Student
                </p>
                <p className={`font-sans text-xs px-4 text-center mt-2 ${
                  darkMode ? "text-slate-400" : "text-slate-500"
                }`}>
                  Passion for Web Technologies, Clean Code, & Machine Learning. Currently residing in Visakhapatnam, India.
                </p>

                {/* Micro tech grid indicators */}
                <div className="flex gap-2 mt-4" id="avatar-languages">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                    darkMode ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-600"
                  }`}>JAVA</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                    darkMode ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-600"
                  }`}>PYTHON</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                    darkMode ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-600"
                  }`}>SQL</span>
                </div>
              </div>

              {/* Float floating pill items */}
              <div
                className={`absolute -top-4 -right-2 p-3 rounded-2xl shadow-lg border flex items-center gap-2 ${
                  darkMode ? "bg-slate-900/90 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-800"
                }`}
                id="floating-badge-1"
              >
                <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-500">
                  <Sparkles className="w-4 h-4 animate-bounce" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 leading-none">CGPA</p>
                  <p className="text-xs font-bold font-sans">8.6 / 10</p>
                </div>
              </div>

              <div
                className={`absolute -bottom-4 -left-4 p-3 rounded-2xl shadow-lg border flex items-center gap-2 ${
                  darkMode ? "bg-slate-900/90 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-800"
                }`}
                id="floating-badge-2"
              >
                <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-500">
                  <Cpu className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 leading-none">Status</p>
                  <p className="text-xs font-bold font-sans">B.Tech 2027</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
