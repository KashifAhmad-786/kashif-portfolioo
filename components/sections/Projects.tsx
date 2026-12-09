"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS } from "@/lib/data";
import { ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const EASE = [0.22, 1, 0.36, 1] as const;

function ProjectCard({
  project,
  featured = false,
}: {
  project: (typeof PROJECTS)[0];
  featured?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: EASE }}
      className={`surface-card overflow-hidden flex flex-col ${featured ? "lg:col-span-1" : ""}`}
    >
      {/* Preview Banner */}
      <div
        className="relative overflow-hidden bg-[#101516] border-b border-white/[0.08]"
        style={{ height: featured ? 220 : 184 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-opacity duration-200 hover:opacity-90"
          onError={(e) => {
            const t = e.target as HTMLImageElement;
            t.style.display = "none";
            const parent = t.parentElement;
            if (parent) {
              parent.style.background = "#153C3E";
              parent.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:1rem;font-weight:600;color:#F2F5F4;font-family:'Outfit',sans-serif;padding:0 16px;text-align:center;">${project.title}</div>`;
            }
          }}
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-semibold text-base leading-snug text-[#F2F5F4]">
            {project.title}
          </h3>
        </div>
        <p className="text-xs mb-4 text-[#707E7E]">
          Role: <span className="text-[#7FB5B7] font-medium">{project.role}</span>
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((t) => (
            <span key={t} className="tech-badge">
              {t}
            </span>
          ))}
        </div>

        {/* Problem statement */}
        <p className="text-xs leading-relaxed mb-4 text-[#9EABAA]">
          <span className="text-[#F2F5F4] font-medium">Problem: </span>
          {project.problem}
        </p>

        {/* Expandable details */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="mb-3">
                <p className="text-xs font-medium mb-2 text-[#F2F5F4]">Solution</p>
                <ul className="space-y-1.5">
                  {project.solution.map((s) => (
                    <li key={s} className="text-xs flex items-start gap-2 text-[#9EABAA]">
                      <span className="w-1 h-1 rounded-full flex-shrink-0 mt-1.5 bg-[#7FB5B7]" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-3 rounded-xl mb-4 bg-[#101516] border border-[#266367]/60">
                <p className="text-xs font-medium mb-1 text-[#7FB5B7]">Outcome</p>
                <p className="text-xs text-[#9EABAA]">{project.outcome}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle */}
        <button
          onClick={() => setExpanded((p) => !p)}
          className="text-xs flex items-center gap-1 mb-4 text-[#9EABAA] hover:text-[#7FB5B7] transition-colors w-fit"
        >
          {expanded ? (
            <>
              <ChevronUp size={13} strokeWidth={1.5} /> Show less
            </>
          ) : (
            <>
              <ChevronDown size={13} strokeWidth={1.5} /> View details
            </>
          )}
        </button>

        {/* Actions */}
        <div className="flex gap-2 mt-auto">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2 text-xs btn-primary"
            >
              <ExternalLink size={13} strokeWidth={1.5} /> Live Demo
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2 text-xs btn-secondary"
            >
              <FaGithub size={13} /> GitHub
            </a>
          )}
          {!project.demo && !project.github && (
            <span className="text-xs py-2 px-3 rounded-lg text-[#9EABAA] bg-[#101516] border border-white/[0.08]">
              In active development
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-padding relative bg-[#0E1313] border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: EASE }}
          className="text-center mb-16"
        >
          <p className="section-eyebrow">Projects</p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#F2F5F4]">
            Real-World{" "}
            <span className="text-[#7FB5B7]">MERN Development</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm text-[#9EABAA]">
            End-to-end projects demonstrating UI design, API integration, authentication, database management, and deployment.
          </p>
        </motion.div>

        {/* Featured grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {featured.map((p) => (
            <ProjectCard key={p.id} project={p} featured />
          ))}
        </div>

        {/* Other projects */}
        <div className="grid sm:grid-cols-2 gap-6">
          {rest.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.15, ease: EASE }}
          className="flex justify-center mt-12"
        >
          <a
            href="https://github.com/KashifAhmad-786"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 text-sm btn-primary flex items-center gap-2"
          >
            <FaGithub size={16} /> View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
