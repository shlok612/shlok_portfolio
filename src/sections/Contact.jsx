import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaPaperPlane } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

// Custom Codolio SVG Icon
const SiCodolio = ({ size = 24, className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={{ width: size, height: size }}
  >
    <path d="M8 3H7a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2h1" />
    <path d="M12 9a3 3 0 1 0 0 6" />
    <path d="M16 3h1a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2h-1" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // null, 'success', 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const submitData = {
      access_key: personalInfo.web3formsKey,
      name: formData.name,
      email: formData.email,
      message: formData.message,
      subject: `New Message from ${formData.name} via Portfolio`,
      from_name: "Shlok Portfolio Hub"
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(submitData)
      });

      const result = await response.json();
      if (result.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        console.error("Web3Forms submission failed:", result.message);
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error("Connection error during form submission:", error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      // Clear feedback alerts after 10 seconds
      setTimeout(() => setSubmitStatus(null), 10000);
    }
  };

  return (
    <section 
      id="contact" 
      className="py-24 px-6 relative max-w-7xl mx-auto border-t border-white/5"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Side: Contact Information */}
        <div className="lg:col-span-5 text-left space-y-8">
          <div className="space-y-2">
            <span className="text-sm font-mono tracking-widest text-purple-400 font-bold uppercase">
              // TELEMETRY
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-mono uppercase">
              GET IN TOUCH
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded" />
          </div>

          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            I'm currently seeking SDE internships and full-time junior engineering roles. If you have an exciting project, a role that fits my skill set, or just want to chat backend architecture, drop me a message!
          </p>

          <div className="space-y-6">
            {/* Email Card */}
            <div className="flex items-center space-x-4 group">
              <div className="p-3.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/10 group-hover:border-purple-500/30 group-hover:scale-110 duration-300 shadow-[0_0_15px_rgba(168,85,247,0.1)]">
                <FaEnvelope size={18} />
              </div>
              <div>
                <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest">Email</h4>
                <a 
                  href={`mailto:${personalInfo.email}`} 
                  className="text-sm md:text-base font-bold text-white hover:text-purple-300 transition duration-300"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>

            {/* Phone Card */}
            <div className="flex items-center space-x-4 group">
              <div className="p-3.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/10 group-hover:border-blue-500/30 group-hover:scale-110 duration-300 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                <FaPhone size={18} />
              </div>
              <div>
                <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest">Phone</h4>
                <a 
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} 
                  className="text-sm md:text-base font-bold text-white hover:text-blue-300 transition duration-300"
                >
                  {personalInfo.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Social Profiles Grid */}
          <div className="space-y-3 pt-4 border-t border-white/5">
            <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest">CONNECT ON</h4>
            <div className="flex space-x-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-white/5 border border-white/5 text-gray-300 hover:text-purple-400 hover:border-purple-500/30 hover:scale-110 duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]"
                aria-label="GitHub Profile"
              >
                <FaGithub size={24} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-white/5 border border-white/5 text-gray-300 hover:text-blue-400 hover:border-blue-500/30 hover:scale-110 duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.25)]"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin size={24} />
              </a>
              <a
                href={personalInfo.codolio}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-white/5 border border-white/5 text-gray-300 hover:text-orange-400 hover:border-orange-500/30 hover:scale-110 duration-300 hover:shadow-[0_0_20px_rgba(249,115,22,0.25)]"
                aria-label="Codolio Profile"
              >
                <SiCodolio size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="lg:col-span-7 w-full">
          <form 
            onSubmit={handleSubmit}
            className="glass-card border border-white/5 rounded-2xl p-6 md:p-8 space-y-6 relative overflow-hidden text-left"
          >
            {/* Subtle background decoration */}
            <div className="absolute top-[-30px] right-[-30px] w-28 h-28 rounded-full bg-blue-600/5 blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name Input */}
              <div className="space-y-2">
                <label htmlFor="name" className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-[#0a0f1d]/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition duration-300 text-sm font-sans placeholder-gray-600"
                  placeholder="John Doe"
                />
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-[#0a0f1d]/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition duration-300 text-sm font-sans placeholder-gray-600"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            {/* Message Input */}
            <div className="space-y-2">
              <label htmlFor="message" className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                Message Content
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows="5"
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-[#0a0f1d]/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition duration-300 text-sm font-sans resize-none placeholder-gray-600"
                placeholder="Enter details here..."
              />
            </div>

            {/* Glowing Action Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center space-x-2 py-3 px-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-medium rounded-xl transition duration-300 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.55)] disabled:opacity-50 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
            >
              {isSubmitting ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <FaPaperPlane size={14} className="group-hover:translate-x-1 duration-300" />
                  <span className="tracking-wide">Send Message</span>
                </>
              )}
            </button>

            {/* Feedback Notifications */}
            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl text-emerald-400 text-xs font-mono text-center"
              >
                ✓ MESSAGE TRANSMITTED SUCCESSFULLY. BACKEND STATUS: OK (200).
              </motion.div>
            )}

            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-500/10 border border-red-500/30 p-4 rounded-xl text-red-400 text-xs font-mono text-center"
              >
                ⚠ TRANSMISSION FAILURE. PLEASE CHECK YOUR WEB3FORMS ACCESS KEY IN portfolioData.js AND NETWORK CONNECTION.
              </motion.div>
            )}
          </form>
        </div>

      </div>
    </section>
  );
}
