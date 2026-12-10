"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PERSONAL } from "@/lib/data";
import { Download, Send, ChevronDown, MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const EASE = [0.22, 1, 0.36, 1] as const;

const HERO_METRICS = [
  { value: "10+", label: "Real-World Projects" },
  { value: "2+", label: "Years Experience" },
  { value: "10+", label: "Deployed AI Workflows" },
  { value: "100%", label: "On-site Ready" },
];

/* ── Rotating subtitle ─────────────────────────────────────────── */
const ROLES = [
  "Full Stack Developer",
  "MERN Stack Engineer",
  "AI Workflow Builder",
  "AI Automation Specialist",
  "AI-Enhanced Developer",
];

function RotatingRole() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx((i) => (i + 1) % ROLES.length);
        setVisible(true);
      }, 300);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className="inline-block text-[#7FB5B7]"
      style={{
        transition:
          "opacity 300ms cubic-bezier(0.22, 1, 0.36, 1), transform 300ms cubic-bezier(0.22, 1, 0.36, 1)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(6px)",
        fontFamily: "var(--font-outfit), 'Outfit', sans-serif",
      }}
    >
      {ROLES[idx]}
    </span>
  );
}

export default function Hero() {
  const scrollToNext = () => {
    const el = document.getElementById("about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-[#0B0F0F] border-b border-white/[0.06]"
      style={{ paddingTop: "88px" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center py-12 lg:py-20">
          {/* Left: Intro & Actions */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-medium mb-8 bg-[#141B1B] border border-white/[0.08] text-[#9EABAA]"
            >
              <span className="h-2 w-2 rounded-full bg-[#36A672]" />
              Open to work · Available now
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F2F5F4] mb-4"
            >
              Hi, I&apos;m {PERSONAL.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
              className="text-2xl sm:text-3xl font-medium mb-6"
              style={{ fontFamily: "var(--font-outfit), 'Outfit', sans-serif" }}
            >
              <RotatingRole />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: EASE }}
              className="text-base sm:text-lg leading-relaxed mb-8 max-w-xl text-[#9EABAA]"
            >
              Specializing in{" "}
              <span className="text-[#F2F5F4] font-medium">
                Full Stack, AI Integration, AI Workflow Automation, N8N Workflow Specialist
              </span>
              , and{" "}
              <span className="text-[#F2F5F4] font-medium">RAG Based ChatBot</span>. Building
              reliable, responsive web applications with clean architecture and
              AI-assisted engineering workflows.
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: EASE }}
              className="flex flex-wrap items-center gap-3 mb-10"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-6 py-3 text-sm btn-primary"
              >
                View Projects
              </a>
              <a
                href={PERSONAL.resumePdf}
                download
                className="px-6 py-3 text-sm btn-secondary flex items-center gap-2"
              >
                <Download size={16} strokeWidth={1.5} /> Download Resume
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-2 text-[#9EABAA] hover:text-[#F2F5F4] transition-colors"
              >
                <Send size={15} strokeWidth={1.5} /> Contact Me
              </a>
            </motion.div>

            {/* Social links & Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.3, ease: EASE }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-lg border border-white/[0.08] bg-[#141B1B] text-[#9EABAA] hover:text-[#F2F5F4] hover:bg-[#153C3E] hover:border-[#266367] transition-colors"
              >
                <FaGithub size={17} />
              </a>
              <a
                href={PERSONAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-lg border border-white/[0.08] bg-[#141B1B] text-[#9EABAA] hover:text-[#F2F5F4] hover:bg-[#153C3E] hover:border-[#266367] transition-colors"
              >
                <FaLinkedinIn size={16} />
              </a>
              <div className="h-4 w-px bg-white/[0.08]" />
              <span className="inline-flex items-center gap-1.5 text-sm text-[#9EABAA]">
                <MapPin size={15} strokeWidth={1.5} className="text-[#7FB5B7]" />
                {PERSONAL.location}
              </span>
            </motion.div>
          </div>

          {/* Right: 2x2 Key Metrics Grid */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/[0.08] bg-[#101516] p-4 sm:p-5">
              <div className="flex items-center justify-between px-1 pb-4 mb-4 border-b border-white/[0.06]">
                <span className="text-xs font-medium text-[#7FB5B7]">Engineering snapshot</span>
                <span className="text-xs text-[#707E7E]">Full Stack Developer</span>
              </div>

              <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                {HERO_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="surface-card px-5 py-6 border-t-2 border-t-[#153C3E] flex flex-col justify-between min-h-[128px]"
                  >
                    <div className="counter-number text-3xl sm:text-[2.125rem] leading-none">
                      {metric.value}
                    </div>
                    <div className="text-xs sm:text-sm text-[#9EABAA] mt-3 leading-snug">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToNext}
        className="hidden sm:flex absolute bottom-5 left-1/2 -translate-x-1/2 text-[#707E7E] hover:text-[#F2F5F4] transition-colors p-2"
        aria-label="Scroll to about section"
      >
        <ChevronDown size={22} strokeWidth={1.5} />
      </button>
    </section>
  );
}
