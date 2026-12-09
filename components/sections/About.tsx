"use client";

import { motion } from "framer-motion";
import { PERSONAL, CAREER_PATH, ABOUT_ACHIEVEMENTS, EDUCATION } from "@/lib/data";
import {
  Download,
  FolderOpen,
  GraduationCap,
  Rocket,
  Layers,
  ShieldCheck,
  Cpu,
  ArrowRight,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.45, delay, ease: EASE },
});

const ACHIEVEMENT_ICONS: Record<string, React.ReactNode> = {
  rocket: <Rocket size={18} strokeWidth={1.5} />,
  layers: <Layers size={18} strokeWidth={1.5} />,
  shield: <ShieldCheck size={18} strokeWidth={1.5} />,
  cpu: <Cpu size={18} strokeWidth={1.5} />,
};

export default function About() {
  return (
    <section id="about" className="section-padding relative bg-[#0E1313] border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Title */}
        <motion.div {...fadeUp()} className="text-center mb-16">
          <p className="section-eyebrow">About me</p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#F2F5F4]">
            Full-Stack Engineering &amp;{" "}
            <span className="text-[#7FB5B7]">AI Workflow Automation</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div>
            <motion.p {...fadeUp(0.08)} className="text-base leading-relaxed mb-8 text-[#9EABAA]">
              I am {PERSONAL.name}, a{" "}
              <span className="text-[#F2F5F4] font-medium">
                Full Stack Developer &amp; AI Automation Specialist
              </span>{" "}
              focused on building scalable web applications and intelligent systems. My core stack
              spans{" "}
              <span className="text-[#F2F5F4] font-medium">
                React.js, Next.js, Node.js, Express.js, and MongoDB
              </span>
              .
              <br />
              <br />
              Beyond web applications, I build end-to-end{" "}
              <span className="text-[#F2F5F4] font-medium">
                AI integrations, custom AI ChatBots, and n8n workflow solutions
              </span>{" "}
              that connect APIs, automate business operations, and deliver reliable production
              software through AI-assisted engineering workflows.
            </motion.p>

            {/* Career Path */}
            <motion.div {...fadeUp(0.14)} className="mb-8">
              <p className="text-xs font-medium text-[#707E7E] mb-3">Career progression</p>
              <div className="flex flex-wrap items-center gap-2">
                {CAREER_PATH.map((step, i) => {
                  const isLast = i === CAREER_PATH.length - 1;
                  return (
                    <div key={step} className="flex items-center gap-2">
                      <span
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium border ${
                          isLast
                            ? "bg-[#153C3E] border-[#266367] text-[#F2F5F4]"
                            : "bg-[#141B1B] border-white/[0.08] text-[#9EABAA]"
                        }`}
                      >
                        {step}
                      </span>
                      {!isLast && (
                        <ArrowRight size={14} strokeWidth={1.5} className="text-[#707E7E]" />
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Education */}
            <motion.div {...fadeUp(0.2)} className="surface-card p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#153C3E] border border-[#266367] text-[#F2F5F4]">
                <GraduationCap size={20} strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-semibold text-[#F2F5F4]">{EDUCATION.degree}</p>
                <p className="text-sm text-[#9EABAA] mt-0.5">{EDUCATION.university}</p>
                <span className="text-xs mt-2 px-2.5 py-0.5 rounded-md inline-block bg-[#153C3E] border border-[#266367] text-[#F2F5F4]">
                  {EDUCATION.status} · {EDUCATION.year}
                </span>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div {...fadeUp(0.26)} className="flex flex-wrap items-center gap-3 mt-8">
              <a
                href={PERSONAL.resumePdf}
                download
                className="px-5 py-2.5 text-sm btn-primary flex items-center gap-2"
              >
                <Download size={15} strokeWidth={1.5} /> Download CV
              </a>
              <a
                href={PERSONAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 text-sm btn-secondary flex items-center gap-2"
              >
                LinkedIn
              </a>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-4 py-2.5 rounded-lg font-medium flex items-center gap-2 text-sm text-[#9EABAA] hover:text-[#F2F5F4] transition-colors"
              >
                <FolderOpen size={15} strokeWidth={1.5} /> See Projects
              </a>
            </motion.div>
          </div>

          {/* Right Column */}
          <div>
            <motion.p {...fadeUp(0.08)} className="text-xs font-medium text-[#707E7E] mb-4">
              Key achievements
            </motion.p>
            <div className="grid grid-cols-2 gap-4">
              {ABOUT_ACHIEVEMENTS.map((a, i) => (
                <motion.div
                  key={a.label}
                  {...fadeUp(0.08 * i)}
                  className="surface-card p-5"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#153C3E] border border-[#266367] text-[#F2F5F4] flex items-center justify-center mb-4">
                    {ACHIEVEMENT_ICONS[a.icon] ?? <Rocket size={18} strokeWidth={1.5} />}
                  </div>
                  <div
                    className="text-2xl font-semibold text-[#F2F5F4] mb-1 tabular-nums"
                    style={{ fontFamily: "var(--font-outfit), 'Outfit', sans-serif" }}
                  >
                    {a.value}
                  </div>
                  <div className="text-xs leading-snug text-[#9EABAA]">{a.label}</div>
                </motion.div>
              ))}
            </div>

            {/* What I bring */}
            <motion.div {...fadeUp(0.32)} className="surface-card p-6 mt-6">
              <p className="font-semibold text-[#F2F5F4] mb-4">What I bring</p>
              <ul className="space-y-3">
                {[
                  "End-to-end Full Stack development with React.js, Next.js, Node.js, and MongoDB",
                  "AI Workflow Automation and custom n8n workflow orchestration",
                  "AI Integration and custom AI ChatBots powered by LLM APIs and RAG",
                  "Authentication systems, admin dashboards, and scalable REST APIs",
                  "AI-assisted engineering workflows using Claude, Cursor, and modern tooling",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#9EABAA]">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2 bg-[#7FB5B7]" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
