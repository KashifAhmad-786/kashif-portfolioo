"use client";

import { motion } from "framer-motion";
import { EXPERIENCE, PERSONAL } from "@/lib/data";
import { Download, Briefcase, Building2, Calendar, Check } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const EXP_ICONS: Record<string, React.ReactNode> = {
  briefcase: <Briefcase size={18} strokeWidth={1.5} />,
  building: <Building2 size={18} strokeWidth={1.5} />,
};

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative bg-[#0B0F0F] border-b border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: EASE }}
          className="text-center mb-16"
        >
          <p className="section-eyebrow">Experience</p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#F2F5F4]">
            Practical Development{" "}
            <span className="text-[#7FB5B7]">Experience</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm text-[#9EABAA]">
            Freelancing and internship experience through real-world projects and team collaboration.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical hairline */}
          <div
            className="absolute left-5 top-0 bottom-0 w-px timeline-line"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EXPERIENCE.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1, ease: EASE }}
                className="relative pl-14 sm:pl-16"
              >
                {/* Icon node */}
                <div className="absolute left-0 top-1 w-10 h-10 rounded-full flex items-center justify-center bg-[#153C3E] border border-[#266367] text-[#F2F5F4] z-[1]">
                  {EXP_ICONS[exp.icon] ?? <Briefcase size={18} strokeWidth={1.5} />}
                </div>

                {/* Card */}
                <div className="surface-card p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-semibold text-lg text-[#F2F5F4]">{exp.role}</h3>
                      <p className="text-sm font-medium text-[#7FB5B7] mt-0.5">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs px-2.5 py-1 rounded-md font-medium bg-[#153C3E] border border-[#266367] text-[#F2F5F4]">
                        {exp.type}
                      </span>
                      {exp.current && (
                        <span className="text-xs px-2.5 py-1 rounded-md font-medium bg-[#36A672]/15 border border-[#36A672]/35 text-[#4CC38A]">
                          Current
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs mb-5 flex items-center gap-1.5 text-[#707E7E] tabular-nums">
                    <Calendar size={14} strokeWidth={1.5} />
                    {exp.period}
                  </p>

                  {/* Responsibilities */}
                  <div className="mb-5">
                    <p className="text-xs font-medium text-[#707E7E] mb-3">Responsibilities</p>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((r) => (
                        <li key={r} className="flex items-start gap-3 text-sm text-[#9EABAA]">
                          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2 bg-[#7FB5B7]" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Achievements */}
                  <div className="flex flex-wrap gap-2">
                    {exp.achievements.map((a) => (
                      <span
                        key={a}
                        className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-md bg-[#101516] border border-[#266367]/70 text-[#D4E4E3]"
                      >
                        <Check size={12} strokeWidth={2} className="text-[#7FB5B7]" />
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.15, ease: EASE }}
          className="flex flex-wrap justify-center gap-3 mt-12"
        >
          <a
            href={PERSONAL.resumePdf}
            download
            className="px-5 py-2.5 text-sm btn-primary flex items-center gap-2"
          >
            <Download size={15} strokeWidth={1.5} /> Download Full Resume
          </a>
          <a
            href={PERSONAL.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 text-sm btn-secondary flex items-center gap-2"
          >
            LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}
