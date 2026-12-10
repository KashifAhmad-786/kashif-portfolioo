"use client";

import { useState, useEffect, useRef } from "react";
import { PERSONAL } from "@/lib/data";
import { Menu, X, Download } from "lucide-react";

const NAV_LINKS = [
  { label: "Home",          href: "#home" },
  { label: "About",         href: "#about" },
  { label: "Skills",        href: "#skills" },
  { label: "Projects",      href: "#projects" },
  { label: "AI Automation", href: "#ai-automation" },
  { label: "Experience",    href: "#experience" },
  { label: "Contact",       href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobile] = useState(false);
  const [active, setActive] = useState("home");
  const ticking = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(() => {
          const scrollTop = window.scrollY;
          setScrolled(scrollTop > 60);

          const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
          for (const id of [...sections].reverse()) {
            const el = document.getElementById(id);
            if (el && scrollTop >= el.offsetTop - 120) {
              setActive(id);
              break;
            }
          }
          ticking.current = false;
        });
        ticking.current = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobile(false);
    if (href === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.querySelector<HTMLElement>(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color] duration-200 ${
        scrolled
          ? "backdrop-blur-md border-b border-white/[0.08] bg-[#0B0F0F]/95"
          : "bg-transparent"
      }`}
    >
      <nav
        className={`max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between transition-[height] duration-200 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }}
          className="flex items-center gap-2.5 select-none group"
        >
          <span className="w-8 h-8 rounded-lg bg-[#153C3E] border border-[#266367] flex items-center justify-center text-xs font-semibold text-[#F2F5F4]">
            MK
          </span>
          <span
            className="font-semibold text-lg text-[#F2F5F4] tracking-tight"
            style={{ fontFamily: "var(--font-outfit), 'Outfit', sans-serif" }}
          >
            Muhammad Kashif
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = active === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? "bg-[#153C3E] text-[#F2F5F4] border border-[#266367]"
                      : "text-[#9EABAA] hover:text-[#F2F5F4] hover:bg-white/[0.04] border border-transparent"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href={PERSONAL.resumePdf}
            download
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm btn-primary"
          >
            <Download size={15} strokeWidth={1.75} /> Hire Me
          </a>
          <button
            className="lg:hidden p-2 rounded-lg text-[#9EABAA] hover:text-[#F2F5F4] hover:bg-white/[0.05] transition-colors"
            onClick={() => setMobile((p) => !p)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-200 ${
          mobileOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-4 mt-2 mb-4 rounded-2xl border border-white/[0.08] bg-[#101516] p-4 shadow-xl shadow-black/40">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = active === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#153C3E] text-[#F2F5F4] border border-[#266367]"
                        : "text-[#9EABAA] hover:text-[#F2F5F4] hover:bg-white/[0.04]"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-4 border-t border-white/[0.08]">
            <a
              href={PERSONAL.resumePdf}
              download
              className="flex items-center justify-center gap-2 w-full py-2.5 text-sm btn-primary"
            >
              <Download size={15} strokeWidth={1.75} /> Hire Me
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
