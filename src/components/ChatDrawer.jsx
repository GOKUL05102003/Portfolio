import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  User,
  Send,
  X,
  RotateCcw,
  ExternalLink,
  Copy,
  Check,
  Activity,
  FileText,
  Sparkles,
  Target,
  MessageSquare,
  Briefcase,
} from "lucide-react";
import {
  PROFILE,
  ALL_SKILLS,
  PROJECTS,
  INTERNSHIPS,
  PREDEFINED_QA,
  RESUME_CONTEXT,
  matchPredefinedAnswer,
  getLocalAnswer,
} from "../data/portfolioData";
import { ChatbotNeuralCore } from "./ChatbotNeuralCore";
import { useMediaQuery } from "../hooks/use-media-query";

function renderFormattedContent(text) {
  const lines = text.split("\n");
  const tokenRegex =
    /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s)]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|\+91\s?[0-9]{10})/g;
  const mdLinkRegex = /^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^\+91\s?[0-9]{10}$/;
  const urlRegex = /^https?:\/\//;

  return lines.map((line, lineIdx) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={lineIdx} className="h-1.5" />;
    }

    const isBullet = trimmed.startsWith("- ") || trimmed.startsWith("• ");
    const content = isBullet ? trimmed.slice(2) : line;
    const parts = content.split(tokenRegex);

    const renderedParts = parts.map((part, i) => {
      if (!part) return null;

      const mdMatch = part.match(mdLinkRegex);
      if (mdMatch) {
        const [, label, href] = mdMatch;
        const isRawUrlLabel = urlRegex.test(label);
        return (
          <a
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-[#00E5D4] underline decoration-[#00E5D4]/60 underline-offset-2 font-semibold hover:text-[#38BDF8] inline-flex items-center gap-1 transition-colors ${
              isRawUrlLabel ? "break-all" : "break-words"
            }`}
          >
            <span>{label}</span>
            <ExternalLink size={11} className="inline shrink-0" />
          </a>
        );
      }

      if (urlRegex.test(part)) {
        return (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#00E5D4] underline decoration-[#00E5D4]/60 underline-offset-2 font-semibold hover:text-[#38BDF8] inline-flex items-center gap-1 break-all transition-colors"
          >
            <span>{part}</span>
            <ExternalLink size={11} className="inline shrink-0" />
          </a>
        );
      }
      if (emailRegex.test(part)) {
        return (
          <a
            key={i}
            href={`mailto:${part}`}
            className="text-[#00E5D4] underline decoration-[#00E5D4]/60 underline-offset-2 font-semibold hover:text-[#38BDF8] break-all transition-colors"
          >
            {part}
          </a>
        );
      }
      if (phoneRegex.test(part)) {
        return (
          <a
            key={i}
            href={`tel:${part.replace(/\s+/g, "")}`}
            className="text-[#00E5D4] underline decoration-[#00E5D4]/60 underline-offset-2 font-semibold hover:text-[#38BDF8] break-all transition-colors"
          >
            {part}
          </a>
        );
      }

      const boldParts = part.split(/(\*\*[^*]+\*\*)/g);
      return boldParts.map((bp, bidx) => {
        if (bp.startsWith("**") && bp.endsWith("**")) {
          return (
            <strong key={bidx} className="font-bold text-[#F5F3EE]">
              {bp.slice(2, -2)}
            </strong>
          );
        }
        return bp;
      });
    });

    if (isBullet) {
      return (
        <div key={lineIdx} className="flex items-start gap-2.5 mt-2 ml-0.5">
          <span className="size-1.5 rounded-full bg-[#00E5D4] mt-2 shrink-0" />
          <div className="flex-1 leading-relaxed text-[#CBD5E1] text-xs sm:text-[13px]">{renderedParts}</div>
        </div>
      );
    }

    return (
      <div key={lineIdx} className={lineIdx > 0 ? "mt-2" : ""}>
        {renderedParts}
      </div>
    );
  });
}

function buildLocalRoleFitAnalysis(jdText) {
  const lower = jdText.toLowerCase();

  const matchedSkills = ALL_SKILLS.filter((skill) => {
    const token = skill.name.toLowerCase().replace(".js", "");
    return (
      lower.includes(token) ||
      (skill.name === "RAG" && (lower.includes("retrieval") || lower.includes("hybrid") || lower.includes("bm25") || lower.includes("rrf"))) ||
      (skill.name === "MCP" && lower.includes("model context protocol")) ||
      (skill.name === "LangChain" && lower.includes("lcel"))
    );
  }).map((s) => s.name);

  const transferableBridges = [];
  if (/(openai|gpt|claude|anthropic|bedrock|vertex|llama)/i.test(lower)) {
    transferableBridges.push("Production LLM orchestration (Gemini + LangChain LCEL & LangGraph) transfers cleanly across model providers");
  }
  if (/(pinecone|qdrant|weaviate|faiss|milvus|pgvector|vector)/i.test(lower)) {
    transferableBridges.push("Hands-on ChromaDB embeddings, BM25 Hybrid Search & Reciprocal Rank Fusion (RRF) translate directly to any vector store");
  }
  if (/(django|flask|node|express|spring|microservice|backend)/i.test(lower)) {
    transferableBridges.push("Production FastAPI async REST APIs and automated webhook engineering ensure immediate backend onboarding");
  }
  if (/(next|vue|typescript|frontend|ui)/i.test(lower)) {
    transferableBridges.push("Modern React.js, JavaScript, and Streamlit UI development adapts rapidly to any web stack");
  }
  if (/(postgres|oracle|mongodb|database|data)/i.test(lower)) {
    transferableBridges.push("SQL query tuning (MySQL · HackerRank certified) and persistent vector-store recovery engineering");
  }

  const matchedProjects = PROJECTS.filter((p) => {
    const hay = `${p.title} ${p.description} ${p.technologies.join(" ")}`.toLowerCase();
    return matchedSkills.some((s) => hay.includes(s.toLowerCase().replace(".js", "")));
  });

  if (matchedSkills.length >= 2) {
    return [
      "**Executive Hire Recommendation — Strong Role Alignment**",
      `• **Verified Direct Stack Matches (${matchedSkills.length}):** ${matchedSkills.join(", ")}`,
      ...(transferableBridges.length > 0
        ? [`• **Transferable Coverage:** ${transferableBridges.slice(0, 2).join("; ")}`]
        : []),
      `• **Live Production Internship Proof:** Engineering real-time Voice AI (STT + LLMs + TTS) CRM workflows, automated webhooks, Meta Graph API sync, MCP server tooling, and My Team admin controls at **${INTERNSHIPS[0].company}** (${INTERNSHIPS[0].period}).`,
      `• **Flagship Project Proof:** ${
        matchedProjects.length > 0
          ? matchedProjects.map((p) => p.title).join(" · ")
          : "Voice-Interactive Document RAG Pipeline (BM25 + ChromaDB RRF, Gemini LCEL, STT/TTS & Streamlit)"
      }`,
      `• **Why Hire Gokul Now:** Trusted with production client systems during his internship, holds an 8.14 CGPA in CSE with Hugging Face AI Agents & HackerRank SQL credentials, and is immediately open for full-time roles.`,
      `• [View Full Resume](${PROFILE.resumeUrl}) · Direct Email: ${PROFILE.email}`,
    ].join("\n");
  }

  return [
    "**Executive Hire Case — High-ROI Candidate Beyond Exact Keywords**",
    ...(matchedSkills.length === 1
      ? [`• **Direct Skill Match:** ${matchedSkills[0]} — reinforced by full-stack AI production ownership.`]
      : []),
    ...(transferableBridges.length > 0
      ? [`• **Strong Transferable Foundations:** ${transferableBridges.join("; ")}.`]
      : [
          "• **Multi-Paradigm Adaptability:** Proven across Python, JavaScript, Java, C, FastAPI, React.js, Streamlit, .NET, MySQL, and ChromaDB — backed by an **8.14 CGPA in B.E. CSE** and verified certifications (Hugging Face AI Agents, TCS iON AI, HackerRank SQL).",
        ]),
    `• **Live Production Shipping (Dakini AI Intern):** Already trusted to build production Voice AI (STT, LLMs, TTS) CRM pipelines, automated webhooks, Meta Graph API integrations, MCP server tooling, and My Team user governance.`,
    "• **End-to-End Flagship Engineering:** Built the **Voice-Interactive Document RAG Pipeline** spanning all 5 core systems (Document Intelligence, BM25 + ChromaDB RRF Retrieval, Gemini + LangChain LCEL, Voice STT/TTS, and Source Transparency + Vector-Store Recovery in Streamlit) plus a **96% clinical accuracy** PyTorch vision classifier.",
    "• **Why Interview Gokul:** Rapid learner who moves from unfamiliar docs to shipped production code fast, communicates cleanly, and brings real AI + API depth from day one.",
    `• [Review Full Resume](${PROFILE.resumeUrl}) · Direct Email: ${PROFILE.email}`,
  ].join("\n");
}

const QUICK_QUESTIONS_GRID = [
  { label: "30-Sec Summary", query: "30-Sec Executive Summary" },
  { label: "Dakini Internship?", query: "Internships?" },
  { label: "Top Project (RAG)", query: "Voice-Interactive Document RAG Pipeline architecture?" },
  { label: "All Projects?", query: "Projects?" },
  { label: "Skills?", query: "Skills?" },
  { label: "Credentials?", query: "Certifications?" },
];

const FOLLOW_UP_SUGGESTIONS = [
  { label: "Voice RAG 5-Area Architecture", query: "Voice-Interactive Document RAG Pipeline architecture?" },
  { label: "Availability & Roles", query: "Availability & Roles?" },
  { label: "Contact details", query: "Contact details?" },
];

const INITIAL_GREETING =
  "Hi! I am Gokul's AI Copilot. Explore his **Dakini AI internship**, his **Voice-Interactive Document RAG Pipeline** (BM25 + ChromaDB RRF, Gemini LCEL, Streamlit), or switch to **Check JD Fit** above to test role compatibility.";

export function ChatDrawer({
  isOpen,
  onClose,
  onOpen,
  isDark = true,
  isAboutSection = true,
  pendingPrompt = null,
  onClearPendingPrompt,
}) {
  const [chatQuery, setChatQuery] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [copiedEmailSidebar, setCopiedEmailSidebar] = useState(false);
  const [roleFitMode, setRoleFitMode] = useState(false);
  const isDesktopLayout = useMediaQuery("(min-width: 768px)");
  const [chatHistory, setChatHistory] = useState([
    {
      id: "init-greeting",
      role: "assistant",
      text: INITIAL_GREETING,
      source: "Verified Copilot",
      isRoleFit: false,
      time: "Just now",
    },
  ]);

  const msgIdRef = useRef(1);
  const loadingRef = useRef(false);
  const askFnRef = useRef(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const chatWindowRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatHistory, chatLoading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleAskAssistant = useCallback(
    async (customQuestion, modeOverride = null) => {
      const rawQuestion = (customQuestion ?? chatQuery).trim();
      if (!rawQuestion || loadingRef.current) return;

      const isJdEvaluation =
        modeOverride === "jd" ? true : modeOverride === "qa" ? false : roleFitMode;
      if (modeOverride === "qa") {
        setRoleFitMode(false);
      }
      const displayQuestion = isJdEvaluation ? `[JD Role-Fit Evaluation]\n${rawQuestion}` : rawQuestion;

      setChatQuery("");

      const userTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      const userMsgId = `msg-${msgIdRef.current++}`;

      setChatHistory((prev) => [
        ...prev,
        {
          id: userMsgId,
          role: "user",
          text: displayQuestion,
          time: userTime,
        },
      ]);

      if (!isJdEvaluation) {
        const matchedAnswer = PREDEFINED_QA[rawQuestion] ?? matchPredefinedAnswer(rawQuestion);
        if (matchedAnswer) {
          const botMsgId = `msg-${msgIdRef.current++}`;
          setChatHistory((prev) => [
            ...prev,
            {
              id: botMsgId,
              role: "assistant",
              text: matchedAnswer,
              source: "Verified Resume KB",
              isRoleFit: false,
              time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            },
          ]);
          return;
        }
      }

      loadingRef.current = true;
      setChatLoading(true);

      let reply = "";
      let sourceLabel = isJdEvaluation ? "HR Role-Fit Evaluator" : "Verified KB";
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 5500);

      try {
        try {
          const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";
          if (apiKey) {
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
            const systemPrompt = isJdEvaluation
              ? "You are Gokul's Executive Career Advocate speaking to HR/hiring managers. Strictly stay 100% factual to Resume Details (never fabricate unlisted tools). First highlight direct or closely transferable overlaps. Crucially, when specific JD technologies do not match verbatim, make a compelling, confident business case to interview and hire Gokul based on his real proven strengths: live production AI Engineer Internship at Dakini AI (Voice STT/LLMs/TTS CRM pipelines, automated webhooks, Meta Graph API, MCP tooling, My Team), his 5-area Voice-Interactive Document RAG Pipeline (PDF metadata, BM25 + ChromaDB RRF, Gemini LangChain LCEL, Voice STT/TTS, source transparency & vector-store recovery on Streamlit), 96% clinical accuracy EfficientNet-B7 PyTorch model, 8.14 CGPA CSE core, and fast ramp-up across stacks."
              : "You are Gokul's Assistant on Gokul R's portfolio website. Answer accurately and concisely strictly using the provided resume context. Highlight Dakini AI as an internship and Voice-Interactive Document RAG Pipeline (BM25 + ChromaDB RRF, Gemini LCEL, Streamlit) as his top project.";

            const payload = {
              contents: [
                {
                  parts: [
                    {
                      text: `Resume Details:\n${RESUME_CONTEXT}\n\n${
                        isJdEvaluation ? "Job Description / Requirements" : "Question"
                      }: ${rawQuestion}`,
                    },
                  ],
                },
              ],
              systemInstruction: {
                parts: [{ text: systemPrompt }],
              },
            };

            const response = await fetch(apiUrl, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
              signal: controller.signal,
            });
            if (response.ok) {
              const result = await response.json();
              const candidateText = result?.candidates?.[0]?.content?.parts?.[0]?.text;
              if (candidateText) {
                reply = candidateText.trim();
                sourceLabel = isJdEvaluation ? "Gemini HR Fit Analysis" : "Gemini AI Synthesis";
              }
            }
          }
        } catch {
          // Fallback immediately when offline, timed out, or unconfigured
        } finally {
          window.clearTimeout(timeoutId);
        }

        if (!reply) {
          reply = isJdEvaluation ? buildLocalRoleFitAnalysis(rawQuestion) : getLocalAnswer(rawQuestion);
        }

        const botMsgId = `msg-${msgIdRef.current++}`;
        setChatHistory((prev) => [
          ...prev,
          {
            id: botMsgId,
            role: "assistant",
            text: reply,
            source: sourceLabel,
            isRoleFit: isJdEvaluation,
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ]);
      } finally {
        loadingRef.current = false;
        setChatLoading(false);
      }
    },
    [chatQuery, roleFitMode],
  );

  useEffect(() => {
    askFnRef.current = handleAskAssistant;
  }, [handleAskAssistant]);

  useEffect(() => {
    if (!isOpen || !pendingPrompt) return;
    const promptToSend = pendingPrompt;
    onClearPendingPrompt?.();
    queueMicrotask(() => {
      askFnRef.current?.(promptToSend, "qa");
    });
  }, [isOpen, pendingPrompt, onClearPendingPrompt]);

  const handleCopyText = (text, idx) => {
    navigator.clipboard?.writeText(text);
    setCopiedIndex(idx);
    window.setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleCopySidebarEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopiedEmailSidebar(true);
    window.setTimeout(() => setCopiedEmailSidebar(false), 1800);
  };

  const handleClearChat = () => {
    loadingRef.current = false;
    setChatLoading(false);
    setChatHistory([
      {
        id: `msg-${msgIdRef.current++}`,
        role: "assistant",
        text: INITIAL_GREETING,
        source: "Verified Copilot",
        isRoleFit: false,
        time: "Just now",
      },
    ]);
  };

  const showFloatingTrigger = !isOpen && !isAboutSection;

  const modalPortal =
    typeof document !== "undefined"
      ? createPortal(
          <AnimatePresence>
            {isOpen && (
              <>
                <motion.div
                  key="chat-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="fixed inset-0 z-[90] bg-[#04060A]/80"
                  onClick={onClose}
                />

                <motion.div
                  ref={chatWindowRef}
                  key="chat-window"
                  data-floating-chat="true"
                  initial={{ opacity: 0, scale: 0.97, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 8 }}
                  transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:bottom-5 sm:right-5 z-[95] sm:w-[min(1080px,calc(100vw-40px))] h-[min(740px,calc(100dvh-24px))] sm:h-[min(740px,calc(100dvh-40px))] rounded-3xl bg-[#07090D] border border-[#00E5D4]/25 shadow-[0_25px_90px_rgba(0,0,0,0.95),0_0_45px_rgba(0,229,212,0.08)] overflow-hidden flex flex-col md:flex-row"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Gokul's AI Assistant Studio"
                >
                  {/* Left Section: Rectangular Interactive Developer Character Panel + Profile Snapshot */}
                  <div className="w-full md:w-[235px] lg:w-[33%] shrink-0 hidden md:flex flex-col justify-between gap-3 p-4 lg:p-5 border-r border-white/[0.08] relative overflow-hidden bg-gradient-to-b from-[#0C131C] via-[#090D14] to-[#07090D]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#38BDF8]/[0.09] blur-[90px]"
                    />

                    <div className="relative z-10 flex items-center justify-between shrink-0">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1117] border border-[#38BDF8]/30">
                        <span className="relative flex size-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00E5D4] opacity-75" />
                          <span className="relative inline-flex size-2 rounded-full bg-[#00E5D4]" />
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#38BDF8] font-semibold">
                          AI Assistant
                        </span>
                      </div>
                    </div>

                    {/* Rectangular ORBIT AI Eye Panel */}
                    <div className="relative z-10 flex-1 w-full min-h-[220px] rounded-2xl border border-[#20B8E8]/25 bg-[#070B10] shadow-[inset_0_0_20px_rgba(0,212,200,0.06),0_10px_28px_rgba(0,0,0,0.5)] overflow-hidden">
                      {isDesktopLayout && (
                        <ChatbotNeuralCore
                          containerRef={chatWindowRef}
                          thinking={chatLoading}
                          mode={roleFitMode ? "jd" : "qa"}
                        />
                      )}
                    </div>

                    {/* Profile Snapshot (Desktop lg+) */}
                    <div className="relative z-10 hidden lg:block p-4 rounded-2xl bg-[#0D1117]/95 border border-white/[0.09] space-y-3 shrink-0 shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-heading font-bold text-sm text-[#F5F3EE] block">
                        {PROFILE.name}
                      </span>
                      <span className="font-mono text-[10px] text-[#94A3B8]">
                        {PROFILE.location}
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-[#00E5D4]/10 text-[#00E5D4] border border-[#00E5D4]/25 font-mono text-[9.5px] font-semibold uppercase">
                      AI Engineer
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 font-mono text-[9.5px] text-center">
                    <div className="rounded-lg bg-[#07090D] border border-white/[0.07] py-1.5 px-1">
                      <span className="block font-bold text-[#F5F3EE]">Dakini AI</span>
                      <span className="text-[#64748B]">Internship</span>
                    </div>
                    <div className="rounded-lg bg-[#07090D] border border-white/[0.07] py-1.5 px-1">
                      <span className="block font-bold text-[#00E5D4]">Voice RAG</span>
                      <span className="text-[#64748B]">Top Project</span>
                    </div>
                    <div className="rounded-lg bg-[#07090D] border border-white/[0.07] py-1.5 px-1">
                      <span className="block font-bold text-[#F5F3EE]">25+</span>
                      <span className="text-[#64748B]">Skills</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <a
                      href={PROFILE.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00E5D4] to-[#38BDF8] hover:brightness-110 text-[#07090D] py-2 font-mono text-[10.5px] font-bold uppercase tracking-wider transition-all"
                    >
                      <FileText size={12} />
                      <span>Resume</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySidebarEmail}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#07090D] hover:border-[#00E5D4]/50 text-[#CBD5E1] hover:text-[#00E5D4] py-2 font-mono text-[10.5px] font-semibold uppercase tracking-wider transition-colors"
                    >
                      {copiedEmailSidebar ? (
                        <>
                          <Check size={12} className="text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} />
                          <span>Email</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-[10px] font-mono text-[#64748B]">
                    <Activity size={11} className="text-[#00E5D4]" />
                    <span>Resume-grounded responses active</span>
                  </div>
                </div>
              </div>

              {/* Right Interactive Studio Column */}
              <div className="flex-1 flex flex-col justify-between h-full min-h-0 bg-[#07090D] relative overflow-hidden">
                {/* Top Studio Header + Mobile Compact Character + Mode Switcher */}
                <div className="border-b border-white/[0.08] bg-[#0B1018]/95 px-3 sm:px-6 py-2.5 sm:py-3 shrink-0 z-10 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                      {/* Compact Rectangular ORBIT AI Eye Panel on Mobile (< md) */}
                      <div className="md:hidden w-[54px] h-[58px] rounded-xl border border-[#20B8E8]/30 bg-[#070B10] overflow-hidden shrink-0 shadow-[0_0_12px_rgba(0,212,200,0.1)]">
                        {!isDesktopLayout && (
                          <ChatbotNeuralCore
                            compact
                            containerRef={chatWindowRef}
                            thinking={chatLoading}
                            mode={roleFitMode ? "jd" : "qa"}
                          />
                        )}
                      </div>
                      <div className="hidden md:flex size-9 rounded-full bg-gradient-to-br from-[#00E5D4] to-[#38BDF8] p-[1.5px] shrink-0">
                        <div className="size-full rounded-full bg-[#07090D] flex items-center justify-center text-[#00E5D4]">
                          <Bot size={17} />
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                          <h3 className="font-heading font-bold text-[13px] sm:text-base text-[#F5F3EE] leading-tight whitespace-nowrap">
                            Gokul&apos;s AI Copilot
                          </h3>
                          <span className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-mono text-[9px] sm:text-[10px] font-semibold">
                            <span className="size-1.5 rounded-full bg-emerald-400" />
                            Online
                          </span>
                        </div>
                        <p className="font-mono text-[9.5px] sm:text-[10px] text-[#94A3B8] truncate">
                          Interactive Resume Assistant &amp; JD Fit
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={handleClearChat}
                        title="Reset conversation"
                        className="size-8 rounded-full bg-[#07090D] border border-white/10 hover:border-[#00E5D4]/40 text-[#94A3B8] hover:text-[#00E5D4] flex items-center justify-center transition-colors"
                        aria-label="Reset chat"
                      >
                        <RotateCcw size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        title="Close assistant (ESC)"
                        className="size-8 rounded-full bg-[#07090D] border border-white/10 hover:border-white/30 text-[#94A3B8] hover:text-[#F5F3EE] flex items-center justify-center transition-colors"
                        aria-label="Close assistant"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  </div>

                  {/* Prominent Dual-Mode Tab Bar with Gliding Active Indicator */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#07090D] p-1 w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={() => {
                          setRoleFitMode(false);
                          inputRef.current?.focus();
                        }}
                        className={`relative flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 sm:px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold whitespace-nowrap transition-colors ${
                          !roleFitMode
                            ? "text-[#F5F3EE]"
                            : "text-[#94A3B8] hover:text-white"
                        }`}
                      >
                        {!roleFitMode && (
                          <motion.span
                            layoutId="chatModePill"
                            transition={{ type: "spring", stiffness: 400, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-[#141C28] border border-white/15 shadow-xs"
                          />
                        )}
                        <MessageSquare size={12} className={`relative z-10 shrink-0 ${!roleFitMode ? "text-[#00E5D4]" : ""}`} />
                        <span className="relative z-10">Ask Copilot</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setRoleFitMode(true);
                          inputRef.current?.focus();
                        }}
                        className={`relative flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 sm:px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold whitespace-nowrap transition-colors ${
                          roleFitMode
                            ? "text-[#07090D]"
                            : "text-[#00E5D4] border border-[#00E5D4]/30 hover:border-[#00E5D4]"
                        }`}
                      >
                        {roleFitMode && (
                          <motion.span
                            layoutId="chatModePill"
                            transition={{ type: "spring", stiffness: 400, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#00E5D4] to-[#38BDF8] shadow-[0_0_20px_rgba(0,229,212,0.35)]"
                          />
                        )}
                        <Target size={12} className="relative z-10 shrink-0" />
                        <span className="relative z-10">Check JD Fit</span>
                        <span
                          className={`relative z-10 hidden min-[375px]:inline rounded px-1.5 py-0.5 text-[8.5px] uppercase tracking-wider ${
                            roleFitMode
                              ? "bg-[#07090D]/15 text-[#07090D]"
                              : "bg-[#00E5D4]/20 text-[#00E5D4]"
                          }`}
                        >
                          HR Mode
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Messages Feed with Rich Aurora Backdrop */}
                <div className="relative flex-1 flex flex-col overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      backgroundImage: `
                        radial-gradient(ellipse at 15% 15%, rgba(0, 229, 212, 0.08), transparent 50%),
                        radial-gradient(ellipse at 85% 80%, rgba(56, 189, 248, 0.07), transparent 50%),
                        linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)
                      `,
                      backgroundSize: "100% 100%, 100% 100%, 40px 40px, 40px 40px",
                    }}
                  />

                  <div className="relative z-10 flex-1 overflow-y-auto overscroll-contain px-4 sm:px-6 py-4 space-y-4">
                    {chatHistory.map((msg, index) => {
                      const isUser = msg.role === "user";
                      const isLatestAssistant = !isUser && index === chatHistory.length - 1;
                      return (
                        <motion.div
                          key={msg.id ?? index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25 }}
                          className={`flex flex-col relative z-10 ${isUser ? "items-end" : "items-start"}`}
                        >
                          <div
                            className={`flex items-center gap-2 mb-1.5 px-1 font-mono text-[10.5px] text-[#94A3B8] ${
                              isUser ? "flex-row-reverse" : "flex-row"
                            }`}
                          >
                            <div
                              className={`size-5 rounded-full flex items-center justify-center ${
                                isUser
                                  ? "bg-[#38BDF8]/25 text-[#38BDF8]"
                                  : "bg-gradient-to-br from-[#00E5D4] to-[#38BDF8] text-[#07090D]"
                              }`}
                            >
                              {isUser ? <User size={11} /> : <Bot size={11} />}
                            </div>
                            <span className="font-semibold text-[#F5F3EE]">
                              {isUser ? "You" : "Gokul's Copilot"}
                            </span>
                            {!isUser && msg.source && (
                              <span className="rounded-md bg-[#00E5D4]/10 border border-[#00E5D4]/25 px-1.5 py-0.5 text-[9px] text-[#00E5D4]">
                                {msg.source}
                              </span>
                            )}
                            <span className="text-[10px] text-[#64748B]">{msg.time}</span>

                            {!isUser && (
                              <button
                                type="button"
                                onClick={() => handleCopyText(msg.text, index)}
                                className="ml-1 p-1 text-[#64748B] hover:text-[#00E5D4] transition-colors"
                                title="Copy response"
                                aria-label="Copy response"
                              >
                                {copiedIndex === index ? (
                                  <Check size={12} className="text-emerald-400" />
                                ) : (
                                  <Copy size={12} />
                                )}
                              </button>
                            )}
                          </div>

                          <div
                            className={`max-w-[94%] sm:max-w-[86%] text-xs sm:text-[13px] leading-relaxed shadow-md ${
                              isUser
                                ? "px-4 py-2.5 rounded-2xl rounded-tr-sm bg-gradient-to-r from-[#00E5D4] to-[#38BDF8] text-[#07090D] font-semibold"
                                : msg.isRoleFit
                                  ? "p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#0E1E28] via-[#0B141D] to-[#090E16] border border-[#00E5D4]/45 text-[#E2E8F0] shadow-[0_10px_32px_rgba(0,229,212,0.12)]"
                                  : "p-4 sm:p-4.5 rounded-2xl bg-gradient-to-br from-[#0F1620] to-[#0A0F17] border border-white/[0.1] text-[#E2E8F0]"
                            }`}
                          >
                            {!isUser && msg.isRoleFit && (
                              <div className="mb-2.5 pb-2 border-b border-[#00E5D4]/20 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[#00E5D4]">
                                <span className="inline-flex items-center gap-1.5 font-bold">
                                  <Briefcase size={12} />
                                  HR Candidate Fit Scorecard
                                </span>
                                <span className="text-emerald-400">Interview Ready</span>
                              </div>
                            )}

                            {isUser ? (
                              <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere]">{msg.text}</p>
                            ) : (
                              <div className="space-y-1 break-words [overflow-wrap:anywhere]">
                                {renderFormattedContent(msg.text)}
                              </div>
                            )}
                          </div>

                          {!roleFitMode && !msg.isRoleFit && isLatestAssistant && index > 0 && !chatLoading && (
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {FOLLOW_UP_SUGGESTIONS.map((s) => (
                                <button
                                  key={s.label}
                                  type="button"
                                  onClick={() => handleAskAssistant(s.query)}
                                  className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#0D1117] hover:border-[#00E5D4]/50 hover:-translate-y-0.5 px-2.5 py-1 font-mono text-[10px] text-[#94A3B8] hover:text-[#00E5D4] transition-all"
                                >
                                  <Sparkles size={10} />
                                  <span>{s.label}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      );
                    })}

                    {chatLoading && (
                      <div className="flex items-center gap-2.5 text-[#00E5D4]">
                        <div className="size-6 rounded-full bg-gradient-to-br from-[#00E5D4] to-[#38BDF8] text-[#07090D] flex items-center justify-center shrink-0">
                          <Bot size={13} />
                        </div>
                        <div className="px-4 py-2.5 rounded-2xl bg-[#0D1117] border border-[#00E5D4]/25 flex items-center gap-2">
                          <span className="font-mono text-xs">
                            {roleFitMode ? "Evaluating role alignment & strengths" : "Synthesizing verified resume details"}
                          </span>
                          <span className="flex items-center gap-1 ml-1">
                            <span className="size-1.5 rounded-full bg-[#00E5D4] animate-bounce" />
                            <span className="size-1.5 rounded-full bg-[#00E5D4] animate-bounce" style={{ animationDelay: "150ms" }} />
                            <span className="size-1.5 rounded-full bg-[#00E5D4] animate-bounce" style={{ animationDelay: "300ms" }} />
                          </span>
                        </div>
                      </div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>
                </div>

                {/* Quick Prompts Strip in Copilot Q&A Mode Only (No Default Questions in JD Check) */}
                {!roleFitMode && (
                  <div className="px-4 sm:px-6 py-3 border-t border-white/[0.08] bg-[#0A0D13] shrink-0 space-y-2 z-10">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] block">
                      Quick Prompts
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2">
                      {QUICK_QUESTIONS_GRID.map((q) => (
                        <button
                          key={q.query}
                          type="button"
                          onClick={() => handleAskAssistant(q.query)}
                          className="px-2.5 py-2 rounded-xl bg-[#0D1117] border border-white/[0.08] hover:border-[#00E5D4]/50 hover:bg-[#00E5D4]/10 text-[11px] font-mono font-medium text-[#CBD5E1] hover:text-[#00E5D4] transition-colors text-center truncate"
                        >
                          {q.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Input Bar */}
                <div className="px-4 sm:px-6 py-3 bg-[#07090D] border-t border-white/[0.08] shrink-0 z-10">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleAskAssistant();
                    }}
                    className={`relative flex items-center rounded-2xl bg-[#0D1117] border transition-colors ${
                      roleFitMode
                        ? "border-[#00E5D4] shadow-[0_0_24px_rgba(0,229,212,0.18)]"
                        : "border-white/15 focus-within:border-[#00E5D4]"
                    }`}
                  >
                    <input
                      ref={inputRef}
                      type="text"
                      value={chatQuery}
                      onChange={(e) => setChatQuery(e.target.value)}
                      placeholder={
                        roleFitMode
                          ? "Paste job description or required skills — click Evaluate Fit..."
                          : "Ask anything about Gokul's internship, RAG pipeline, or stack..."
                      }
                      className="flex-1 bg-transparent px-4 py-3 text-xs sm:text-sm text-[#F5F3EE] placeholder-[#64748B] focus:outline-none"
                    />

                    {chatQuery && (
                      <button
                        type="button"
                        onClick={() => setChatQuery("")}
                        className="p-1 mr-1 text-[#94A3B8] hover:text-white"
                        aria-label="Clear input"
                      >
                        <X size={14} />
                      </button>
                    )}

                    <button
                      type="submit"
                      disabled={chatLoading || !chatQuery.trim()}
                      className="m-1.5 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00E5D4] to-[#38BDF8] hover:brightness-110 text-[#07090D] px-3 py-2 font-mono text-[11px] font-bold disabled:opacity-35 transition-all shrink-0"
                      aria-label={roleFitMode ? "Evaluate JD Fit" : "Send message"}
                    >
                      {roleFitMode && <span className="hidden sm:inline">Evaluate Fit</span>}
                      <Send size={14} />
                    </button>
                  </form>
                </div>
              </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body,
        )
      : null;

  return (
    <>
      <aside
        data-floating-chat="true"
        data-nav-theme={isDark ? "dark" : "light"}
        aria-label="AI Assistant Quick Trigger"
        aria-hidden={!showFloatingTrigger}
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 transition-opacity duration-200 ease-out ${
          showFloatingTrigger ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <button
          type="button"
          onClick={(e) => onOpen?.(e)}
          tabIndex={showFloatingTrigger ? 0 : -1}
          aria-label="Chat with my Assistant"
          title="Ask Gokul's AI Copilot"
          className={`group relative flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 shadow-xl transition-[border-color,background-color,box-shadow] duration-200 ${
            isDark
              ? "bg-[#0D1117] border-[#00E5D4]/45 text-[#F5F3EE] hover:border-[#00E5D4] hover:bg-[#101924] shadow-[0_12px_32px_rgba(0,0,0,0.65),0_0_20px_rgba(0,229,212,0.18)]"
              : "bg-[#0F1419] border-[#0D7A73]/55 text-[#F6F4EF] hover:border-[#00E5D4] hover:bg-[#131C26] shadow-[0_12px_30px_rgba(15,20,25,0.28),0_0_16px_rgba(13,122,115,0.2)]"
          }`}
        >
          <span className="relative flex size-7 items-center justify-center rounded-xl bg-gradient-to-br from-[#00E5D4] to-[#38BDF8] text-[#07090D] shrink-0">
            <Sparkles size={14} strokeWidth={2.2} />
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 size-2 rounded-full border border-[#0D1117] bg-emerald-400"
            />
          </span>
          <span className="hidden sm:flex flex-col items-start text-left leading-none pr-0.5">
            <span className="font-heading text-[11px] font-bold tracking-tight text-[#F5F3EE]">
              Ask AI
            </span>
            <span className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#00E5D4]">
              Copilot
            </span>
          </span>
        </button>
      </aside>
      {modalPortal}
    </>
  );
}
