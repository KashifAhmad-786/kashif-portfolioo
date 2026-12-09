"use client";

import { motion } from "framer-motion";
import { SKILLS, PERSONAL } from "@/lib/data";
import {
  FolderOpen,
  Download,
  Layout,
  Server,
  Database,
  Wrench,
  Cpu,
  Users,
  Monitor,
  Plug,
  Bot,
  Workflow,
  GitBranch,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  layout: <Layout size={18} strokeWidth={1.5} />,
  server: <Server size={18} strokeWidth={1.5} />,
  database: <Database size={18} strokeWidth={1.5} />,
  wrench: <Wrench size={18} strokeWidth={1.5} />,
  cpu: <Cpu size={18} strokeWidth={1.5} />,
  users: <Users size={18} strokeWidth={1.5} />,
  bot: <Bot size={18} strokeWidth={1.5} />,
  workflow: <Workflow size={18} strokeWidth={1.5} />,
  gitbranch: <GitBranch size={18} strokeWidth={1.5} />,
};

const HIGHLIGHTS = [
  { icon: <Monitor size={18} strokeWidth={1.5} />, text: "20+ responsive React/Next.js pages built" },
  { icon: <Plug size={18} strokeWidth={1.5} />, text: "Multiple REST APIs integrated across projects" },
  { icon: <Database size={18} strokeWidth={1.5} />, text: "MongoDB Atlas databases for production apps" },
  { icon: <Cpu size={18} strokeWidth={1.5} />, text: "AI tools used daily to accelerate development" },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative bg-[#0B0F0F] border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: EASE }}
          className="text-center mb-16"
        >
          <p className="section-eyebrow">Technical skills</p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#F2F5F4]">
            Skills Focused on{" "}
            <span className="text-[#7FB5B7]">Modern Web Development</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm text-[#9EABAA]">
            A curated stack for building scalable, production-ready applications from UI to database.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {SKILLS.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: gi * 0.05, ease: EASE }}
              className="surface-card p-6"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#153C3E] border border-[#266367] text-[#F2F5F4]">
                  {CATEGORY_ICONS[group.icon] ?? <Layout size={18} strokeWidth={1.5} />}
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-[#F2F5F4]">{group.category}</h3>
                  <p className="text-xs text-[#707E7E]">{group.items.length} skills</p>
                </div>
              </div>

              {/* Skill Badges */}
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span key={skill} className="tech-badge cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: EASE }}
          className="surface-card p-6"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HIGHLIGHTS.map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg flex-shrink-0 flex items-center justify-center bg-[#153C3E] border border-[#266367] text-[#F2F5F4]">
                  {item.icon}
                </div>
                <span className="text-xs leading-snug text-[#9EABAA]">{item.text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.15, ease: EASE }}
          className="flex flex-wrap justify-center gap-3 mt-10"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-5 py-2.5 text-sm btn-primary flex items-center gap-2"
          >
            <FolderOpen size={15} strokeWidth={1.5} /> Explore Projects
          </a>
          <a
            href={PERSONAL.resumePdf}
            download
            className="px-5 py-2.5 text-sm btn-secondary flex items-center gap-2"
          >
            <Download size={15} strokeWidth={1.5} /> Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}
