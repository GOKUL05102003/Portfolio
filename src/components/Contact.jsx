import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Copy,
  Check,
  ArrowUpRight,
  FileText,
  Send,
  Bot,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon } from "./TechIcons";

const INQUIRY_TOPICS = [
  "Full-Time AI Engineer",
  "Software Developer Role",
  "GenAI / RAG Project",
  "Schedule Intro Call",
];

export function Contact({ onAskAi }) {
  const [copiedKey, setCopiedKey] = useState(null);
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [senderInfo, setSenderInfo] = useState("");
  const [note, setNote] = useState("");

  const handleCopy = (text, key) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 2200);
  };

  const cleanSender = senderInfo.trim();
  const cleanNote = note.trim();
  const composedSubject = `[Portfolio Inquiry] ${topic}${cleanSender ? ` — ${cleanSender}` : ""}`;
  const composedBody = [
    `Hi Gokul,`,
    "",
    `Reaching out regarding: ${topic}.`,
    cleanSender ? `From: ${cleanSender}` : null,
    cleanNote ? `\nDetails:\n${cleanNote}` : "\nWould love to connect about opportunities with our team.",
    "",
    "Best regards,",
  ]
    .filter((line) => line !== null)
    .join("\n");

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(composedSubject)}&body=${encodeURIComponent(composedBody)}`;

  const recruiterBrief = [
    `${PROFILE.name} — ${PROFILE.role}`,
    `Location: ${PROFILE.location}`,
    `Email: ${PROFILE.email} | Phone: ${PROFILE.phone}`,
    `Current Internship: AI Engineer Intern at Dakini AI (Voice STT/LLMs/TTS, MCP Server Tooling, Automated Webhooks, My Team workflow)`,
    `Top Project: Voice-Interactive Document RAG Pipeline (BM25 + ChromaDB via Reciprocal Rank Fusion, Gemini + LangChain LCEL, STT/TTS & Streamlit)`,
    `Resume: ${PROFILE.resumeUrl}`,
    `GitHub: ${PROFILE.github}`,
    `LinkedIn: ${PROFILE.linkedin}`,
  ].join("\n");

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 py-20 sm:py-28 bg-[#07090D] border-t border-white/[0.08] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(0,229,212,0.07)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4 mb-10 sm:mb-14">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#00E5D4] font-semibold tabular-nums">
              05 / CONTACT CONSOLE
            </span>
            <span className="size-1.5 rounded-full bg-[#00E5D4]" />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#64748B]">
            OPEN FOR OPPORTUNITIES
          </span>
        </div>

        {/* 12-Column Recruiter Hub */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
        >
          {/* Left Column (6 cols): Direct Pitch, Availability & Quick Channels */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <h2 className="font-heading font-bold tracking-[-0.03em] text-3xl sm:text-5xl text-[#F5F3EE] leading-[1.06]">
                Have an Idea? <br />
                Let&apos;s Build{" "}
                <span className="font-serif italic font-normal text-[#00E5D4]">
                  Production AI.
                </span>
              </h2>
              <p className="editorial-copy text-[15px] sm:text-[16.5px] text-[#94A3B8] max-w-[50ch]">
                Actively open to full-time AI Engineer and Software Developer opportunities in Chennai and across India. Reach out directly or prepare a quick outreach note.
              </p>
            </div>

            {/* Availability Quick Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-white/[0.08] bg-[#0D1117] px-3.5 py-3 hover:border-[#00E5D4]/40 hover:-translate-y-0.5 transition-all duration-200">
                <span className="block font-mono text-[9.5px] uppercase tracking-wider text-[#64748B]">
                  Target Roles
                </span>
                <span className="mt-1 block font-heading text-xs font-bold text-[#F5F3EE]">
                  AI Engineer / SDE
                </span>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#0D1117] px-3.5 py-3 hover:border-[#00E5D4]/40 hover:-translate-y-0.5 transition-all duration-200">
                <span className="block font-mono text-[9.5px] uppercase tracking-wider text-[#64748B]">
                  Location
                </span>
                <span className="mt-1 block font-heading text-xs font-bold text-[#F5F3EE]">
                  Chennai / Across India
                </span>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#0D1117] px-3.5 py-3 hover:border-emerald-400/40 hover:-translate-y-0.5 transition-all duration-200">
                <span className="block font-mono text-[9.5px] uppercase tracking-wider text-[#64748B]">
                  Status
                </span>
                <span className="mt-1 inline-flex items-center gap-1.5 font-heading text-xs font-bold text-emerald-400">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  Open to Roles
                </span>
              </div>
            </div>

            {/* Copyable Email & Phone Cards */}
            <div className="space-y-2.5">
              <div className="flex items-center rounded-xl border border-white/[0.09] bg-[#0D1117] hover:border-[#00E5D4]/40 transition-colors">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex-1 min-w-0 inline-flex items-center gap-2.5 px-4 py-3 font-mono text-xs text-[#F5F3EE] hover:text-[#00E5D4] transition-colors"
                >
                  <Mail size={15} className="text-[#00E5D4] shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                  <ArrowUpRight size={13} className="text-[#64748B] shrink-0" />
                </a>
                <div className="h-5 w-px bg-white/[0.08] shrink-0" />
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, "email")}
                  className="px-4 py-3 text-[#94A3B8] hover:text-[#00E5D4] transition-colors shrink-0 inline-flex items-center gap-1.5 font-mono text-[10.5px]"
                  aria-label="Copy email address"
                >
                  {copiedKey === "email" ? (
                    <>
                      <Check size={13} className="text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center rounded-xl border border-white/[0.09] bg-[#0D1117] hover:border-[#38BDF8]/40 transition-colors">
                <a
                  href={`tel:+91${PROFILE.phoneRaw}`}
                  aria-label={`Call ${PROFILE.phone}`}
                  className="flex-1 min-w-0 inline-flex items-center gap-2.5 px-4 py-3 font-mono text-xs text-[#F5F3EE] hover:text-[#38BDF8] transition-colors"
                >
                  <Phone size={15} className="text-[#38BDF8] shrink-0" />
                  <span className="truncate">{PROFILE.phone}</span>
                  <ArrowUpRight size={13} className="text-[#64748B] shrink-0" />
                </a>
                <div className="h-5 w-px bg-white/[0.08] shrink-0" />
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phoneRaw, "phone")}
                  className="px-4 py-3 text-[#94A3B8] hover:text-[#38BDF8] transition-colors shrink-0 inline-flex items-center gap-1.5 font-mono text-[10.5px]"
                  aria-label="Copy phone number"
                >
                  {copiedKey === "phone" ? (
                    <>
                      <Check size={13} className="text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social & Resume Bar */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D1117] border border-white/[0.09] hover:border-white/25 text-xs font-mono font-semibold text-[#CBD5E1] hover:text-[#F5F3EE] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight size={12} />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D1117] border border-white/[0.09] hover:border-[#38BDF8]/40 text-xs font-mono font-semibold text-[#CBD5E1] hover:text-[#38BDF8] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
                <ArrowUpRight size={12} />
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00E5D4]/10 border border-[#00E5D4]/30 hover:bg-[#00E5D4] text-xs font-mono font-semibold text-[#00E5D4] hover:text-[#07090D] transition-colors"
              >
                <FileText size={14} />
                <span>Resume PDF</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          {/* Right Column (6 cols): Interactive Quick Outreach Composer */}
          <div className="lg:col-span-6 rounded-2xl border border-white/[0.09] bg-[#0D1117] p-5 sm:p-7 space-y-5 shadow-xl">
            <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-3.5">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00E5D4] font-semibold">
                  Quick Outreach Composer
                </span>
                <h3 className="font-heading text-lg font-bold text-[#F5F3EE] mt-0.5">
                  Send a Role or Project Inquiry
                </h3>
              </div>
              {onAskAi && (
                <button
                  type="button"
                  onClick={() =>
                    onAskAi(
                      null,
                      "30-Sec Executive Summary",
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#00E5D4]/25 bg-[#00E5D4]/10 px-3 py-1.5 font-mono text-[10.5px] font-semibold text-[#00E5D4] hover:bg-[#00E5D4] hover:text-[#07090D] transition-colors shrink-0"
                >
                  <Bot size={13} />
                  <span>30s AI Summary</span>
                </button>
              )}
            </div>

            {/* Topic Chips */}
            <div className="space-y-2">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                1. Select Topic
              </span>
              <div className="flex flex-wrap gap-2">
                {INQUIRY_TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    className={`px-3 py-1.5 rounded-xl font-mono text-[11px] border transition-colors ${
                      topic === t
                        ? "bg-[#00E5D4]/15 border-[#00E5D4]/50 text-[#00E5D4] font-semibold"
                        : "bg-[#07090D] border-white/[0.08] text-[#94A3B8] hover:text-[#F5F3EE]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Inputs */}
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="outreach-sender"
                  className="block font-mono text-[10px] uppercase tracking-wider text-[#64748B] mb-1.5"
                >
                  2. Your Name / Company (Optional)
                </label>
                  <input
                    id="outreach-sender"
                    type="text"
                    value={senderInfo}
                    onChange={(e) => setSenderInfo(e.target.value)}
                    placeholder="e.g. Elon Musk | SpaceX"
                    className="w-full rounded-xl border border-white/[0.09] bg-[#07090D] px-3.5 py-2.5 text-xs sm:text-sm text-[#F5F3EE] placeholder-[#64748B]/70 focus:outline-none focus:border-[#00E5D4] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="outreach-note"
                    className="block font-mono text-[10px] uppercase tracking-wider text-[#64748B] mb-1.5"
                  >
                    3. Brief Message (Optional)
                  </label>
                  <textarea
                    id="outreach-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="e.g. Hey Gokul, we are scaling AI & autonomous systems at SpaceX — let's connect for an AI Engineer interview."
                    className="w-full rounded-xl border border-white/[0.09] bg-[#07090D] px-3.5 py-2.5 text-xs sm:text-sm text-[#F5F3EE] placeholder-[#64748B]/70 focus:outline-none focus:border-[#00E5D4] transition-colors resize-none"
                  />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <a
                href={mailtoHref}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#00E5D4] hover:bg-[#19F2E2] text-[#07090D] px-4 py-3 font-heading font-bold text-xs sm:text-sm transition-colors shadow-[0_6px_24px_rgba(0,229,212,0.2)]"
              >
                <Send size={15} />
                <span>Open Draft in Email</span>
                <ArrowUpRight size={14} />
              </a>

              <button
                type="button"
                onClick={() => handleCopy(recruiterBrief, "brief")}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#07090D] hover:border-[#00E5D4]/50 text-[#F5F3EE] hover:text-[#00E5D4] px-4 py-3 font-mono text-xs font-semibold transition-colors"
              >
                {copiedKey === "brief" ? (
                  <>
                    <Check size={14} className="text-emerald-400" />
                    <span className="text-emerald-400">Brief Copied!</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={14} className="text-[#00E5D4]" />
                    <span>Copy Recruiter Brief</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
