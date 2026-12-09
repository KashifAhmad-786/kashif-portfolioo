"use client";

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { PERSONAL } from "@/lib/data";
import { Mail, MapPin, Send, Loader2, Plane, Clock } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

const EASE = [0.22, 1, 0.36, 1] as const;

// EmailJS credentials — loaded from .env.local
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
const EMAILJS_AUTOREPLY_TEMPLATE = process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID ?? "";
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

const SUBJECTS = [
  "Job Opportunity",
  "Freelance Project",
  "Internship Offer",
  "General Inquiry",
  "Collaboration",
  "Other",
];

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      toast.error("Email service not configured yet. Please email me directly.");
      return;
    }

    setLoading(true);
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current!,
        EMAILJS_PUBLIC_KEY
      );

      if (EMAILJS_AUTOREPLY_TEMPLATE) {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_AUTOREPLY_TEMPLATE,
          {
            name: form.name,
            email: form.email,
            from_name: "Muhammad Kashif",
            subject: form.subject || "Your message received",
            message: form.message,
          },
          EMAILJS_PUBLIC_KEY
        );
      }

      toast.success("Message sent. Check your inbox for confirmation.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      toast.error("Something went wrong. Please email me directly.");
    } finally {
      setLoading(false);
    }
  };

  const inputClassName =
    "w-full rounded-xl border border-white/[0.08] bg-[#0B0F0F] px-4 py-3 text-sm text-[#F2F5F4] placeholder:text-[#707E7E] outline-none transition-colors focus:border-[#266367]";

  return (
    <section id="contact" className="section-padding relative bg-[#0E1313]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: EASE }}
          className="text-center mb-16"
        >
          <p className="section-eyebrow">Get in touch</p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#F2F5F4]">
            Let&apos;s Build{" "}
            <span className="text-[#7FB5B7]">Something Meaningful</span>
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-sm text-[#9EABAA]">
            Actively seeking React.js, Next.js, and MERN Stack Developer opportunities.
            I usually respond within 2 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Left: Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: EASE }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Availability card */}
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#141B1B] border border-[#36A672]/30">
              <span className="h-2.5 w-2.5 rounded-full bg-[#36A672] flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#4CC38A]">Open to Work</p>
                <p className="text-xs text-[#9EABAA]">Available for new opportunities</p>
              </div>
            </div>

            {/* Contact details */}
            <div className="surface-card p-6 space-y-4">
              <p className="text-xs font-medium text-[#707E7E] mb-2">Contact details</p>
              {[
                {
                  icon: <Mail size={16} strokeWidth={1.5} />,
                  label: "Email",
                  value: PERSONAL.email,
                  href: `mailto:${PERSONAL.email}`,
                },
                {
                  icon: <MapPin size={16} strokeWidth={1.5} />,
                  label: "Location",
                  value: PERSONAL.location,
                  href: undefined,
                },
              ].map((d) => (
                <div key={d.label} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#153C3E] border border-[#266367] text-[#F2F5F4]">
                    {d.icon}
                  </div>
                  <div>
                    <p className="text-xs text-[#707E7E]">{d.label}</p>
                    {d.href ? (
                      <a
                        href={d.href}
                        className="text-sm font-medium text-[#F2F5F4] hover:text-[#7FB5B7] transition-colors"
                      >
                        {d.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-[#F2F5F4]">{d.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Open to */}
            <div className="surface-card p-6">
              <p className="text-xs font-medium text-[#707E7E] mb-4">Open to</p>
              <div className="flex flex-wrap gap-2">
                {PERSONAL.openTo.map((o) => (
                  <span
                    key={o}
                    className="text-xs px-3 py-1.5 rounded-md font-medium bg-[#153C3E] border border-[#266367] text-[#F2F5F4]"
                  >
                    {o}
                  </span>
                ))}
                {PERSONAL.willingToRelocate && (
                  <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md font-medium bg-[#101516] border border-[#266367]/60 text-[#D4E4E3]">
                    <Plane size={12} strokeWidth={1.5} className="text-[#7FB5B7]" />
                    Willing to Relocate
                  </span>
                )}
              </div>
            </div>

            {/* Social links */}
            <div className="surface-card p-6">
              <p className="text-xs font-medium text-[#707E7E] mb-4">Connect with me</p>
              <div className="flex gap-3">
                {[
                  { icon: <FaGithub size={17} />, href: PERSONAL.github, label: "GitHub" },
                  { icon: <FaLinkedinIn size={16} />, href: PERSONAL.linkedin, label: "LinkedIn" },
                  { icon: <Mail size={17} strokeWidth={1.5} />, href: `mailto:${PERSONAL.email}`, label: "Email" },
                  {
                    icon: <FaWhatsapp size={17} />,
                    href: `https://wa.me/${PERSONAL.phone.replace(/[^0-9]/g, "")}`,
                    label: "WhatsApp",
                  },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="p-3 rounded-lg border border-white/[0.08] bg-[#101516] text-[#9EABAA] hover:text-[#F2F5F4] hover:bg-[#153C3E] hover:border-[#266367] transition-colors"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
            className="lg:col-span-3"
          >
            <form ref={formRef} onSubmit={handleSubmit} className="surface-card p-6 sm:p-8 space-y-5">
              <p className="font-semibold text-lg text-[#F2F5F4]">Send a message</p>

              {/* Name + Email row */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-2 text-[#9EABAA]">
                    Your Name <span className="text-[#D15B66]">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Name"
                    required
                    className={inputClassName}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-2 text-[#9EABAA]">
                    Email Address <span className="text-[#D15B66]">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                    className={inputClassName}
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs font-medium mb-2 text-[#9EABAA]">Subject</label>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className={`${inputClassName} cursor-pointer`}
                >
                  <option value="" className="bg-[#101516]">
                    Select a subject…
                  </option>
                  {SUBJECTS.map((s) => (
                    <option key={s} value={s} className="bg-[#101516]">
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-medium mb-2 text-[#9EABAA]">
                  Message <span className="text-[#D15B66]">*</span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Tell me about your project or opportunity."
                  required
                  className={`${inputClassName} resize-y min-h-[140px]`}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 text-sm btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    <Send size={16} strokeWidth={1.5} /> Send Message
                  </>
                )}
              </button>

              <p className="text-center text-xs flex items-center justify-center gap-1.5 text-[#707E7E]">
                <Clock size={13} strokeWidth={1.5} />
                Response time: {PERSONAL.responseTime}
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
