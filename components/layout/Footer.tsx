"use client";

import { PERSONAL } from "@/lib/data";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    { icon: <FaGithub size={17} />, href: PERSONAL.github, label: "GitHub" },
    { icon: <FaLinkedinIn size={16} />, href: PERSONAL.linkedin, label: "LinkedIn" },
    { icon: <Mail size={17} strokeWidth={1.5} />, href: `mailto:${PERSONAL.email}`, label: "Email" },
  ];

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#101516]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand + meta */}
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2.5">
              <span className="w-6 h-6 rounded-md bg-[#153C3E] border border-[#266367] flex items-center justify-center text-[11px] font-semibold text-[#F2F5F4]">
                MK
              </span>
              <span
                className="font-semibold text-lg text-[#F2F5F4]"
                style={{ fontFamily: "var(--font-outfit), 'Outfit', sans-serif" }}
              >
                Muhammad Kashif
              </span>
            </div>
            <p className="text-[#9EABAA] text-sm mt-2">
              Full Stack Developer · {PERSONAL.location}
            </p>
            <p className="text-[#707E7E] text-xs mt-1">© {year} Muhammad Kashif</p>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.label}
                className="p-2.5 rounded-lg border border-white/[0.08] bg-[#141B1B] text-[#9EABAA] hover:text-[#F2F5F4] hover:bg-[#153C3E] hover:border-[#266367] transition-colors duration-150"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
