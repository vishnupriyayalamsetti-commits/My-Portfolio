import React from "react";
import { motion } from "motion/react";
import { Download, FileText, Printer, CheckCircle, Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import { personalInfo, educationHistory, skillGroups, projectsList, certificationsList } from "../data";

interface ResumeProps {
  darkMode: boolean;
}

export default function Resume({ darkMode }: ResumeProps) {
  const displayedCertifications = certificationsList.slice(0, 6);

  // Simple print handler targeting the resume visual container
  const handlePrint = () => {
    const printContent = document.getElementById("visual-printable-resume")?.innerHTML;
    const originalContent = document.body.innerHTML;

    if (printContent) {
      // Open a clean custom printing popup or style print override
      const printWindow = window.open("", "_blank");
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>Vishnu_Priya_Yalamsetti_Resume</title>
              <style>
                body {
                  font-family: Arial, sans-serif;
                  color: #333;
                  padding: 40px;
                  line-height: 1.5;
                }
                .header {
                  text-align: center;
                  border-bottom: 2px solid #3b82f6;
                  padding-bottom: 15px;
                  margin-bottom: 20px;
                }
                .name {
                  font-size: 24px;
                  font-weight: bold;
                  text-transform: uppercase;
                  margin: 0;
                  color: #1e3a8a;
                }
                .contact {
                  font-size: 12px;
                  color: #666;
                  margin: 5px 0 0 0;
                }
                .section-title {
                  font-size: 14px;
                  font-weight: bold;
                  text-transform: uppercase;
                  color: #1e3a8a;
                  border-bottom: 1px solid #ddd;
                  margin-top: 20px;
                  margin-bottom: 10px;
                  padding-bottom: 3px;
                }
                .edu-item, .proj-item {
                  margin-bottom: 15px;
                }
                .edu-header, .proj-header {
                  display: flex;
                  justify-content: space-between;
                  font-weight: bold;
                  font-size: 13px;
                }
                .edu-inst, .proj-tech {
                  font-style: italic;
                  font-size: 12px;
                  color: #555;
                }
                .desc {
                  font-size: 12px;
                  color: #444;
                  margin-top: 4px;
                }
                .skills-grid {
                  display: grid;
                  grid-template-columns: repeat(2, 1fr);
                  gap: 10px;
                  font-size: 12px;
                }
                .skill-cat {
                  font-weight: bold;
                }
                @media print {
                  body { padding: 0; }
                }
              </style>
            </head>
            <body>
              <div class="header">
                <h1 class="name">${personalInfo.name}</h1>
                <p class="contact">
                  Email: ${personalInfo.email} | Phone: ${personalInfo.phone} | Location: ${personalInfo.location}
                </p>
                <p class="contact">
                  Github: ${personalInfo.github} | LinkedIn: ${personalInfo.linkedin}
                </p>
              </div>

              <div class="section-title">Professional Summary</div>
              <p class="desc">${personalInfo.aboutText}</p>

              <div class="section-title">Education</div>
              ${educationHistory
                .map(
                  (edu) => `
                <div class="edu-item">
                  <div class="edu-header">
                    <span>${edu.degree}</span>
                    <span>${edu.period}</span>
                  </div>
                  <div class="edu-inst">${edu.institution}</div>
                  <div class="desc"><strong>Score:</strong> ${edu.score} | ${edu.description || ""}</div>
                </div>
              `
                )
                .join("")}

              <div class="section-title">Core Technical Projects</div>
              ${projectsList
                .map(
                  (p) => `
                <div class="proj-item">
                  <div class="proj-header">
                    <span>${p.title}</span>
                  </div>
                  <div class="proj-tech"><strong>Technologies:</strong> ${p.technologies.join(", ")}</div>
                  <p class="desc">${p.description}</p>
                  <p class="desc" style="font-size: 11px;">${p.longDescription || ""}</p>
                </div>
              `
                )
                .join("")}

              <div class="section-title">Technical Skills</div>
              <div class="skills-grid">
                ${skillGroups
                  .map(
                    (g) => `
                  <div>
                    <span class="skill-cat">${g.category}:</span>
                    <span>${g.skills.map((s) => s.name).join(", ")}</span>
                  </div>
                `
                  )
                  .join("")}
              </div>

              <div class="section-title">Certifications</div>
              <ul style="font-size: 12px; margin: 0; padding-left: 20px;">
                ${displayedCertifications
                  .map(
                    (c) => `
                  <li style="margin-bottom: 5px;">
                    <strong>${c.title}</strong> - ${c.organization} (${c.date})
                  </li>
                `
                  )
                  .join("")}
              </ul>
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  // Triggers synthetic textfile content download as fallback
  const handleDownload = () => {
    let text = `==================================================\n`;
    text += `          RESUME: ${personalInfo.name.toUpperCase()}\n`;
    text += `==================================================\n\n`;
    text += `Email: ${personalInfo.email}\n`;
    text += `Phone: ${personalInfo.phone}\n`;
    text += `Location: ${personalInfo.location}\n`;
    text += `LinkedIn: ${personalInfo.linkedin}\n`;
    text += `Github: ${personalInfo.github}\n\n`;

    text += `--------------------------------------------------\n`;
    text += `CAREER OBJECTIVE\n`;
    text += `--------------------------------------------------\n`;
    text += `${personalInfo.aboutText}\n\n`;

    text += `--------------------------------------------------\n`;
    text += `EDUCATION HISTORY\n`;
    text += `--------------------------------------------------\n`;
    educationHistory.forEach((edu) => {
      text += `${edu.degree}\n`;
      text += `${edu.institution} | ${edu.period}\n`;
      text += `${edu.score}\n`;
      text += `${edu.description || ""}\n\n`;
    });

    text += `--------------------------------------------------\n`;
    text += `TECHNICAL PROJECTS\n`;
    text += `--------------------------------------------------\n`;
    projectsList.forEach((p) => {
      text += `Project: ${p.title}\n`;
      text += `Tech: ${p.technologies.join(", ")}\n`;
      text += `Overview: ${p.description}\n`;
      text += `${p.longDescription || ""}\n\n`;
    });

    text += `--------------------------------------------------\n`;
    text += `KEY TECHNICAL SKILLS\n`;
    text += `--------------------------------------------------\n`;
    skillGroups.forEach((g) => {
      text += `${g.category}: ${g.skills.map((s) => s.name).join(", ")}\n`;
    });
    text += "\n";

    text += `--------------------------------------------------\n`;
    text += `PROFESSIONAL CERTIFICATIONS\n`;
    text += `--------------------------------------------------\n`;
    displayedCertifications.forEach((c) => {
      text += `* ${c.title} (${c.organization}) - ${c.date}\n`;
    });

    const fileBlob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const linkElem = document.createElement("a");
    linkElem.href = URL.createObjectURL(fileBlob);
    linkElem.download = "Vishnu_Priya_Yalamsetti_Resume.txt";
    document.body.appendChild(linkElem);
    linkElem.click();
    document.body.removeChild(linkElem);
  };

  return (
    <section
      id="resume"
      className={`py-20 transition-colors duration-300 relative ${
        darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-800"
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" id="resume-container">
        {/* Section Header */}
        <div className="text-center mb-12" id="resume-header">
          <h2 className="text-xs uppercase tracking-widest text-blue-500 font-bold mb-2">
            My CV
          </h2>
          <h3 className={`font-sans font-extrabold text-3xl sm:text-4xl tracking-tight ${
            darkMode ? "text-white" : "text-slate-900"
          }`}>
            Professional Resume
          </h3>
          <div className="w-12 h-1 bg-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8" id="resume-actions-nav">
          <button
            id="resume-btn-download"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-sans font-semibold text-sm px-5 py-3 rounded-xl transition-all shadow-md active:scale-95"
          >
            <Download className="w-4 h-4" />
            Download Text Version
          </button>

          <button
            id="resume-btn-print"
            onClick={handlePrint}
            className={`inline-flex items-center gap-2 border font-sans font-semibold text-sm px-5 py-3 rounded-xl transition-all active:scale-95 ${
              darkMode
                ? "border-slate-800 bg-slate-950 hover:bg-slate-800 text-white"
                : "border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700"
            }`}
          >
            <Printer className="w-4 h-4" />
            Print / Save to PDF
          </button>
        </div>

        {/* Visual Printable Sheet Canvas mockup */}
        <motion.div
          id="visual-printable-resume"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`p-6 sm:p-12 rounded-3xl border transition-all text-left shadow-xl ${
            darkMode
              ? "bg-slate-950 border-slate-800 text-slate-300"
              : "bg-white border-slate-200 text-slate-700"
          }`}
        >
          {/* Header Block */}
          <div className="border-b-2 border-blue-500 pb-6 mb-8 text-center sm:text-left flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4" id="resume-mock-header">
            <div>
              <h4 className={`font-sans font-black text-2xl sm:text-3xl tracking-tight ${
                darkMode ? "text-white" : "text-slate-900"
              }`}>
                {personalInfo.name}
              </h4>
              <p className="font-mono text-xs sm:text-sm text-blue-500 font-semibold tracking-wider uppercase mt-1">
                Final-Year B.Tech Student | Software & Web Developer
              </p>
            </div>

            <div className="flex flex-col items-center sm:items-end space-y-1 text-xs" id="resume-mock-contact-sub">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-blue-500" />
                {personalInfo.email}
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-blue-500" />
                {personalInfo.phone}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-500" />
                {personalInfo.location}
              </span>
            </div>
          </div>

          {/* About Summary Box */}
          <div className="mb-8" id="resume-mock-summary">
            <h5 className={`font-sans font-extrabold text-sm uppercase tracking-wider mb-2 border-b border-dashed ${
              darkMode ? "text-slate-100 border-slate-800" : "text-slate-900 border-slate-200"
            }`}>
              Objective & Competence
            </h5>
            <p className="font-sans text-xs sm:text-sm leading-relaxed text-slate-400 dark:text-slate-300">
              {personalInfo.aboutText}
            </p>
          </div>

          {/* Education list */}
          <div className="mb-8" id="resume-mock-edu">
            <h5 className={`font-sans font-extrabold text-sm uppercase tracking-wider mb-4 border-b border-dashed ${
              darkMode ? "text-slate-100 border-slate-800" : "text-slate-900 border-slate-200"
            }`}>
              Education History
            </h5>

            <div className="space-y-4" id="resume-mock-edu-list">
              {educationHistory.map((edu) => (
                <div key={edu.id} className="relative pl-4 border-l border-blue-500/40" id={`resume-mock-edu-item-${edu.id}`}>
                  <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                    <span className={`font-sans font-bold text-xs sm:text-sm ${
                      darkMode ? "text-white" : "text-slate-900"
                    }`}>
                      {edu.degree}
                    </span>
                    <span className="font-mono text-[10px] sm:text-xs text-slate-500 font-semibold bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded-full">
                      {edu.period}
                    </span>
                  </div>
                  <div className="text-xs text-blue-500 font-semibold mb-2">{edu.institution}</div>
                  <div className="text-xs flex flex-wrap gap-2 text-slate-400">
                    <strong>Score:</strong> {edu.score} | <span className="font-sans italic">{edu.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Grid */}
          <div className="mb-8" id="resume-mock-skills">
            <h5 className={`font-sans font-extrabold text-sm uppercase tracking-wider mb-4 border-b border-dashed ${
              darkMode ? "text-slate-100 border-slate-800" : "text-slate-900 border-slate-200"
            }`}>
              Technical Proficiencies
            </h5>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans" id="resume-mock-skills-cols">
              {skillGroups.map((g, idx) => (
                <div key={g.category} id={`resume-mock-sk-group-${idx}`}>
                  <span className={`font-bold block mb-1 text-blue-500 capitalize`}>{g.category}</span>
                  <span className={darkMode ? "text-slate-300" : "text-slate-600"}>
                    {g.skills.map((s) => s.name).join(", ")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Projects */}
          <div className="mb-8" id="resume-mock-projects">
            <h5 className={`font-sans font-extrabold text-sm uppercase tracking-wider mb-4 border-b border-dashed ${
              darkMode ? "text-slate-100 border-slate-800" : "text-slate-900 border-slate-200"
            }`}>
              Academic Projects
            </h5>

            <div className="space-y-4" id="resume-mock-projects-list">
              {projectsList.map((p) => (
                <div key={p.id} className="relative pl-4 border-l border-indigo-500/40" id={`resume-mock-proj-item-${p.id}`}>
                  <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                    <span className={`font-sans font-bold text-xs sm:text-sm ${
                      darkMode ? "text-white" : "text-slate-900"
                    }`}>
                      {p.title}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono mb-2">
                    <strong className="text-indigo-500">Stack:</strong> {p.technologies.join(", ")}
                  </div>
                  <p className="font-sans text-xs text-slate-400 leading-relaxed mb-1">
                    {p.description}
                  </p>
                  {p.longDescription && (
                    <p className="font-sans text-[11px] text-slate-500 leading-normal italic">
                      {p.longDescription}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Certifications and achievements list */}
          <div id="resume-mock-cert">
            <h5 className={`font-sans font-extrabold text-sm uppercase tracking-wider mb-3 border-b border-dashed ${
              darkMode ? "text-slate-100 border-slate-800" : "text-slate-900 border-slate-200"
            }`}>
              Credentials & Accolades
            </h5>

            <ul className="list-disc list-inside space-y-1 font-sans text-xs text-slate-400" id="resume-mock-cert-ul">
              {displayedCertifications.map((c) => (
                <li key={c.id}>
                  <strong className={darkMode ? "text-slate-200" : "text-slate-800"}>{c.title}</strong> - {c.organization} ({c.date})
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
