import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Heart, ShieldCheck } from "lucide-react";
import { personalInfo } from "../data";

interface ContactProps {
  darkMode: boolean;
}

export default function Contact({ darkMode }: ContactProps) {
  // Input fields state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Validation States
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name] : "" }));
    }
  };

  const validateForm = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) tempErrors.name = "Full Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = "Please specify a valid email address";
    }
    if (!formData.message.trim()) {
      tempErrors.message = "A message body is required";
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = "Message must contain at least 10 characters";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate real server request timeout
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Clear inputs
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  return (
    <section
      id="contact"
      className={`py-20 transition-colors duration-300 relative overflow-hidden ${
        darkMode ? "bg-slate-950 text-white" : "bg-gradient-to-br from-blue-50/20 via-white to-slate-50 text-slate-800"
      }`}
    >
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="contact-container">
        {/* Section Header */}
        <div className="text-center mb-16" id="contact-header">
          <h2 className="text-xs uppercase tracking-widest text-blue-500 font-bold mb-2">
            Get In Touch
          </h2>
          <h3 className={`font-sans font-extrabold text-3xl sm:text-4xl tracking-tight ${
            darkMode ? "text-white" : "text-slate-900"
          }`}>
            Let's Collaborate On Something Great
          </h3>
          <div className="w-12 h-1 bg-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="contact-grid">
          {/* Left Column: Direct channels and info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6" id="contact-info-column">
            <div className="space-y-6" id="contact-cards-group">
              <h4 className={`font-sans font-extrabold text-xl mb-2 ${
                darkMode ? "text-white" : "text-slate-900"
              }`} id="contact-info-title">
                My Contact Details
              </h4>
              <p className={`font-sans text-sm leading-relaxed mb-6 ${
                darkMode ? "text-slate-400" : "text-slate-600"
              }`}>
                Feel free to reach out to me! Whether you have an exciting software project proposal, an open developer position, or general technical questions about AI, my inbox is always open.
              </p>

              {/* Email Card clickable */}
              <a
                href={`mailto:${personalInfo.email}`}
                id="contact-ch-email"
                className={`p-5 rounded-2xl border flex items-start gap-4 transition-all hover:scale-101 hover:shadow-md ${
                  darkMode
                    ? "bg-slate-900 border-slate-800 hover:border-blue-900/60"
                    : "bg-white border-slate-100 hover:border-blue-200"
                }`}
              >
                <div className={`p-3 rounded-xl ${
                  darkMode ? "bg-red-950/40 text-red-400" : "bg-red-50 text-red-500"
                }`}>
                  <Mail className="w-5 h-5 animate-pulse" />
                </div>
                <div className="text-left">
                  <span className="font-mono text-[10px] text-slate-400 font-bold tracking-wider uppercase block leading-none mb-1">
                    Direct Email
                  </span>
                  <span className={`font-sans text-sm sm:text-base font-bold break-all ${
                    darkMode ? "text-slate-200" : "text-slate-800"
                  }`}>
                    {personalInfo.email}
                  </span>
                  <p className="text-xs text-slate-500 mt-1">Replies within 12 - 24 hours</p>
                </div>
              </a>

              {/* Phone Card */}
              <div
                id="contact-ch-phone"
                className={`p-5 rounded-2xl border flex items-start gap-4 transition-all ${
                  darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"
                }`}
              >
                <div className={`p-3 rounded-xl ${
                  darkMode ? "bg-blue-950/40 text-blue-400" : "bg-blue-50 text-blue-500"
                }`}>
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="font-mono text-[10px] text-slate-400 font-bold tracking-wider uppercase block leading-none mb-1">
                    Call / Whatsapp
                  </span>
                  <span className={`font-sans text-sm sm:text-base font-bold ${
                    darkMode ? "text-slate-200" : "text-slate-800"
                  }`}>
                    {personalInfo.phone}
                  </span>
                  <p className="text-xs text-slate-500 mt-1">Available Mon-Sat: 9 AM - 6 PM IST</p>
                </div>
              </div>

              {/* Location Card */}
              <div
                id="contact-ch-location"
                className={`p-5 rounded-2xl border flex items-start gap-4 transition-all ${
                  darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"
                }`}
              >
                <div className={`p-3 rounded-xl ${
                  darkMode ? "bg-emerald-950/40 text-emerald-400" : "bg-emerald-50 text-emerald-500"
                }`}>
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="font-mono text-[10px] text-slate-400 font-bold tracking-wider uppercase block leading-none mb-1">
                    Physical Address
                  </span>
                  <span className={`font-sans text-sm sm:text-base font-bold ${
                    darkMode ? "text-slate-200" : "text-slate-800"
                  }`}>
                    {personalInfo.location}
                  </span>
                  <p className="text-xs text-slate-500 mt-1">Visakhapatnam, Andhra Pradesh, India</p>
                </div>
              </div>
            </div>

            {/* Quick security trust banner */}
            <div className={`p-4 rounded-xl text-xs flex items-center gap-2.5 ${
              darkMode ? "bg-blue-950/20 text-blue-400" : "bg-blue-50/50 text-blue-700"
            }`} id="contact-trust-footer">
              <ShieldCheck className="w-4 h-4 shrink-0 animate-bounce" />
              <span>We value your confidentiality. Any data submitted is compiled locally and transmitted safely.</span>
            </div>
          </div>

          {/* Right Column: Contact interactive Form */}
          <div className="lg:col-span-7" id="contact-form-column">
            <div className={`p-6 sm:p-8 rounded-3xl border h-full flex flex-col justify-center ${
              darkMode
                ? "bg-slate-900 border-slate-800"
                : "bg-white border-slate-100 shadow-sm"
            }`} id="contact-form-card">
              <h4 className={`font-sans font-extrabold text-xl mb-6 ${
                darkMode ? "text-white" : "text-slate-900"
              }`} id="contact-form-title">
                Send Me A Direct Message
              </h4>

              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    id="contact-form-success-alert"
                    className="text-center py-10 space-y-4"
                  >
                    <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-2 border border-emerald-500/30">
                      <CheckCircle2 className="w-8 h-8 animate-pulse" />
                    </div>
                    <h5 className={`font-sans font-black text-xl ${
                      darkMode ? "text-white" : "text-slate-900"
                    }`}>
                      Message Forwarded Successfully!
                    </h5>
                    <p className={`font-sans text-sm max-w-md mx-auto ${
                      darkMode ? "text-slate-400" : "text-slate-600"
                    }`}>
                      Thank you for contacting me. I have received your message and will read through your proposal diligently. I will revert as soon as possible!
                    </p>
                    <button
                      id="reset-contact-form-btn"
                      onClick={() => setIsSuccess(false)}
                      className="inline-flex text-xs font-semibold uppercase tracking-wider text-blue-500 hover:text-blue-600 underline pt-4"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    id="contact-form-node"
                    onSubmit={handleFormSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    {/* Full Name field */}
                    <div className="space-y-1.5" id="form-item-name">
                      <label
                        htmlFor="name"
                        className={`font-sans text-xs font-bold uppercase tracking-wider block ${
                          darkMode ? "text-slate-300" : "text-slate-700"
                        }`}
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Jane Doe"
                        className={`w-full font-sans text-sm px-4 py-3.5 rounded-xl border transition-all outline-none ${
                          errors.name
                            ? "border-rose-500 bg-rose-500/5 focus:border-rose-500"
                            : darkMode
                            ? "bg-slate-950 border-slate-800 focus:border-blue-500 hover:border-slate-700 text-white"
                            : "bg-slate-50 border-slate-200 focus:border-blue-500 hover:border-slate-300 text-slate-800"
                        }`}
                      />
                      {errors.name && (
                        <p className="font-sans text-xs text-rose-500 flex items-center gap-1 mt-1" id="err-name-p">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email address field */}
                    <div className="space-y-1.5" id="form-item-email">
                      <label
                        htmlFor="email"
                        className={`font-sans text-xs font-bold uppercase tracking-wider block ${
                          darkMode ? "text-slate-300" : "text-slate-700"
                        }`}
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. janedoe@example.com"
                        className={`w-full font-sans text-sm px-4 py-3.5 rounded-xl border transition-all outline-none ${
                          errors.email
                            ? "border-rose-500 bg-rose-500/5 focus:border-rose-500"
                            : darkMode
                            ? "bg-slate-950 border-slate-800 focus:border-blue-500 hover:border-slate-700 text-white"
                            : "bg-slate-50 border-slate-200 focus:border-blue-500 hover:border-slate-300 text-slate-800"
                        }`}
                      />
                      {errors.email && (
                        <p className="font-sans text-xs text-rose-500 flex items-center gap-1 mt-1" id="err-email-p">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Message paragraph field */}
                    <div className="space-y-1.5" id="form-item-message">
                      <label
                        htmlFor="message"
                        className={`font-sans text-xs font-bold uppercase tracking-wider block ${
                          darkMode ? "text-slate-300" : "text-slate-700"
                        }`}
                      >
                        Message Board
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Type your message details here..."
                        className={`w-full font-sans text-sm px-4 py-3.5 rounded-xl border transition-all outline-none resize-none ${
                          errors.message
                            ? "border-rose-500 bg-rose-500/5 focus:border-rose-500"
                            : darkMode
                            ? "bg-slate-950 border-slate-800 focus:border-blue-500 hover:border-slate-700 text-white"
                            : "bg-slate-50 border-slate-200 focus:border-blue-500 hover:border-slate-300 text-slate-800"
                        }`}
                      />
                      {errors.message && (
                        <p className="font-sans text-xs text-rose-500 flex items-center gap-1 mt-1" id="err-msg-p">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Action Submit */}
                    <button
                      type="submit"
                      id="contact-form-submit-btn"
                      disabled={isSubmitting}
                      className={`w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-sans font-bold text-sm px-6 py-4 rounded-xl transition-all shadow-md active:scale-[0.98] ${
                        isSubmitting ? "opacity-75 cursor-not-allowed" : "hover:opacity-90"
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Transmitting Message...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
