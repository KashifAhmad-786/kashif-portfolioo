"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Workflow,
  GitBranch,
  MessageSquareCode,
  Bot,
  Layers,
  ArrowRight,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

type AutomationCard = {
  title: string;
  description: string;
  tags: string;
  icon: React.ReactNode;
  diagram: React.ReactNode;
};

const AUTOMATION_CARDS: AutomationCard[] = [
  {
    title: "AI Integration",
    description:
      "Embed LLM APIs, structured outputs, and intelligent features directly into React, Next.js, and MERN applications for real-world user workflows.",
    tags: "OpenAI, Claude API, Next.js, REST APIs",
    icon: <Sparkles size={16} strokeWidth={1.5} />,
    diagram: (
      <svg viewBox="0 0 220 76" className="w-full h-20" fill="none" aria-hidden="true">
        <rect x="14" y="24" width="44" height="28" rx="6" stroke="#7FB5B7" strokeOpacity="0.55" strokeWidth="1.25" />
        <line x1="24" y1="38" x2="48" y2="38" stroke="#7FB5B7" strokeOpacity="0.55" strokeWidth="1.25" />
        <line x1="58" y1="38" x2="86" y2="38" stroke="#7FB5B7" strokeOpacity="0.45" strokeWidth="1.25" />
        <rect x="86" y="18" width="48" height="40" rx="8" stroke="#7FB5B7" strokeOpacity="0.7" strokeWidth="1.25" />
        <circle cx="110" cy="38" r="7" stroke="#7FB5B7" strokeOpacity="0.7" strokeWidth="1.25" />
        <line x1="134" y1="38" x2="162" y2="38" stroke="#7FB5B7" strokeOpacity="0.45" strokeWidth="1.25" />
        <rect x="162" y="24" width="44" height="28" rx="6" stroke="#7FB5B7" strokeOpacity="0.55" strokeWidth="1.25" />
        <circle cx="152" cy="38" r="3" fill="#4CC38A" />
        <path d="M178 38l4 4 8-8" stroke="#7FB5B7" strokeOpacity="0.75" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "AI Workflow Automation",
    description:
      "Automate repetitive business operations, lead routing, and multi-step data pipelines with event-driven triggers and reliable API orchestration.",
    tags: "Webhooks, API Chaining, Event Triggers, Sync",
    icon: <Workflow size={16} strokeWidth={1.5} />,
    diagram: (
      <svg viewBox="0 0 220 76" className="w-full h-20" fill="none" aria-hidden="true">
        {[12, 64, 116, 168].map((x, idx) => (
          <g key={x}>
            <rect
              x={x}
              y="24"
              width="38"
              height="28"
              rx="6"
              stroke="#7FB5B7"
              strokeOpacity={idx === 3 ? 0.8 : 0.5}
              strokeWidth="1.25"
            />
            {idx < 3 && (
              <>
                <line x1={x + 26} y1="38" x2={x + 12} y2="38" stroke="#7FB5B7" strokeOpacity="0.55" strokeWidth="1.25" />
                <line x1={x + 38} y1="38" x2={x + 52} y2="38" stroke="#7FB5B7" strokeOpacity="0.45" strokeWidth="1.25" />
              </>
            )}
          </g>
        ))}
        <circle cx="161" cy="38" r="2.75" fill="#4CC38A" />
        <path d="M181 38l4 4 8-8" stroke="#7FB5B7" strokeOpacity="0.85" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "n8n Workflow Specialist",
    description:
      "Design visual n8n workflows with custom HTTP request nodes, webhook triggers, error handling, and automated CRM, Slack, and email pipelines.",
    tags: "n8n, Webhooks, HTTP Nodes, CRM & Email",
    icon: <GitBranch size={16} strokeWidth={1.5} />,
    diagram: (
      <svg viewBox="0 0 220 76" className="w-full h-20" fill="none" aria-hidden="true">
        <rect x="18" y="25" width="40" height="26" rx="6" stroke="#7FB5B7" strokeOpacity="0.6" strokeWidth="1.25" />
        <circle cx="38" cy="38" r="4" stroke="#7FB5B7" strokeOpacity="0.7" strokeWidth="1.25" />
        <path d="M58 38H86M86 38C96 38 96 20 108 20H126M86 38C96 38 96 56 108 56H126" stroke="#7FB5B7" strokeOpacity="0.5" strokeWidth="1.25" />
        <rect x="126" y="10" width="40" height="20" rx="5" stroke="#7FB5B7" strokeOpacity="0.6" strokeWidth="1.25" />
        <rect x="126" y="46" width="40" height="20" rx="5" stroke="#7FB5B7" strokeOpacity="0.6" strokeWidth="1.25" />
        <path d="M166 20H178C184 20 184 38 190 38H198M166 56H178C184 56 184 38 190 38" stroke="#7FB5B7" strokeOpacity="0.5" strokeWidth="1.25" />
        <circle cx="198" cy="38" r="4" fill="#4CC38A" />
      </svg>
    ),
  },
  {
    title: "RAG-Based ChatBots",
    description:
      "Build custom retrieval-augmented chatbots grounded in your business documents, knowledge bases, and vector search for accurate answers.",
    tags: "RAG, Vector Search, Embeddings, Custom UI",
    icon: <MessageSquareCode size={16} strokeWidth={1.5} />,
    diagram: (
      <svg viewBox="0 0 220 76" className="w-full h-20" fill="none" aria-hidden="true">
        <rect x="28" y="10" width="164" height="56" rx="8" stroke="#7FB5B7" strokeOpacity="0.55" strokeWidth="1.25" />
        <line x1="28" y1="22" x2="192" y2="22" stroke="#7FB5B7" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="38" cy="16" r="1.5" fill="#7FB5B7" fillOpacity="0.6" />
        <circle cx="44" cy="16" r="1.5" fill="#7FB5B7" fillOpacity="0.6" />
        <circle cx="50" cy="16" r="1.5" fill="#7FB5B7" fillOpacity="0.6" />
        <rect x="40" y="30" width="68" height="10" rx="4" stroke="#7FB5B7" strokeOpacity="0.5" strokeWidth="1.1" />
        <rect x="108" y="46" width="72" height="12" rx="4" stroke="#7FB5B7" strokeOpacity="0.7" strokeWidth="1.1" />
        <circle cx="172" cy="52" r="2.5" fill="#4CC38A" />
      </svg>
    ),
  },
  {
    title: "AI Agent Systems",
    description:
      "Create multi-step AI agents capable of calling external tools, querying databases, and executing structured tasks with human-in-the-loop control.",
    tags: "AI Agents, Tool Calling, Memory, Guardrails",
    icon: <Bot size={16} strokeWidth={1.5} />,
    diagram: (
      <svg viewBox="0 0 220 76" className="w-full h-20" fill="none" aria-hidden="true">
        <rect x="82" y="14" width="56" height="48" rx="8" stroke="#7FB5B7" strokeOpacity="0.65" strokeWidth="1.25" />
        <circle cx="110" cy="34" r="6" stroke="#7FB5B7" strokeOpacity="0.75" strokeWidth="1.25" />
        <line x1="96" y1="50" x2="124" y2="50" stroke="#7FB5B7" strokeOpacity="0.55" strokeWidth="1.25" />
        <line x1="34" y1="38" x2="82" y2="38" stroke="#7FB5B7" strokeOpacity="0.45" strokeWidth="1.25" />
        <line x1="138" y1="38" x2="186" y2="38" stroke="#7FB5B7" strokeOpacity="0.45" strokeWidth="1.25" />
        <circle cx="34" cy="38" r="6" stroke="#7FB5B7" strokeOpacity="0.55" strokeWidth="1.25" />
        <circle cx="186" cy="38" r="6" stroke="#7FB5B7" strokeOpacity="0.55" strokeWidth="1.25" />
        <circle cx="128" cy="22" r="2.5" fill="#4CC38A" />
      </svg>
    ),
  },
  {
    title: "Full-Stack AI SaaS",
    description:
      "End-to-end production web apps combining MERN and Next.js architecture, role-based auth, analytics dashboards, and automated AI pipelines.",
    tags: "MERN Stack, Auth, Dashboards, Deployment",
    icon: <Layers size={16} strokeWidth={1.5} />,
    diagram: (
      <svg viewBox="0 0 220 76" className="w-full h-20" fill="none" aria-hidden="true">
        <rect x="30" y="10" width="160" height="56" rx="8" stroke="#7FB5B7" strokeOpacity="0.55" strokeWidth="1.25" />
        <line x1="42" y1="22" x2="84" y2="22" stroke="#7FB5B7" strokeOpacity="0.6" strokeWidth="1.25" />
        <rect x="156" y="17" width="22" height="10" rx="5" stroke="#7FB5B7" strokeOpacity="0.6" strokeWidth="1.1" />
        <polyline
          points="42,54 74,46 102,48 134,34 156,36 176,24"
          stroke="#7FB5B7"
          strokeOpacity="0.75"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="42" y1="58" x2="178" y2="58" stroke="#7FB5B7" strokeOpacity="0.3" strokeDasharray="2 3" strokeWidth="1" />
        <circle cx="176" cy="24" r="3" fill="#4CC38A" />
      </svg>
    ),
  },
];

export default function AiAutomation() {
  return (
    <section
      id="ai-automation"
      className="section-padding relative bg-[#0B0F0F] border-b border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: EASE }}
          className="text-center mb-16"
        >
          <p className="section-eyebrow">AI automation</p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#F2F5F4]">
            Intelligent{" "}
            <span className="text-[#7FB5B7]">Workflows &amp; AI Systems</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm text-[#9EABAA]">
            Practical AI integrations, n8n workflow automation, and custom RAG chatbots built for production reliability.
          </p>
        </motion.div>

        {/* 6-Card Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {AUTOMATION_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05, ease: EASE }}
              className="rounded-2xl bg-[#112627] border border-[#266367]/70 p-6 flex flex-col transition-colors duration-200 hover:border-[#7FB5B7]/60 hover:bg-[#142D2E]"
            >
              {/* Wireframe Diagram */}
              <div className="mb-5 pt-1">{card.diagram}</div>

              {/* Icon + Title */}
              <div className="flex items-center gap-2.5 mb-3">
                <span className="text-[#7FB5B7] flex-shrink-0">{card.icon}</span>
                <h3 className="font-semibold text-base text-[#F2F5F4]">{card.title}</h3>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm leading-relaxed text-[#9EABAA] mb-5 flex-1">
                {card.description}
              </p>

              {/* Tags */}
              <p className="text-xs text-[#707E7E] mb-4">{card.tags}</p>

              {/* Learn More */}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F2F5F4] hover:text-[#7FB5B7] transition-colors w-fit"
              >
                Learn more <ArrowRight size={13} strokeWidth={1.75} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
