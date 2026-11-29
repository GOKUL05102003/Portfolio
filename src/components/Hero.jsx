import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion } from "framer-motion";
import {
  FileText,
  ExternalLink,
  Mail,
  Phone,
  Sparkles,
  Bot,
  ArrowDown,
  Copy,
  Check,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { SkillOrb } from "./hero/SkillOrb";
import { GithubIcon, LinkedinIcon } from "./TechIcons";
import { useVisible } from "../hooks/use-visible";

const PROOF_METRICS = [
  {
    eyebrow: "Active Internship",
    value: "Dakini AI",
    sub: "AI Intern · Voice & MCP",
  },
  {
    eyebrow: "Top Project",
    value: "Voice Document RAG",
    sub: "BM25 + Vector · RRF · LCEL",
  },
  {
    eyebrow: "Core Architecture",
    value: "RAG & AI Agents",
    sub: "LangChain · FastAPI · Chroma",
  },
];

const MARQUEE_TAGS = [
  "Voice AI (STT / LLMs / TTS)",
  "BM25 + ChromaDB Hybrid RRF",
  "Gemini + LangChain LCEL",
  "Model Context Protocol (MCP)",
  "LangGraph Agents",
  "FastAPI & REST Services",
  "PyTorch & EfficientNet-B7",
  "Streamlit & Source Transparency",
  "React.js",
];

const SCRAMBLE_GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789#$%&*+/<=>?";

/**
 * Accessible left-to-right scramble decode text effect.
 * Cycles uniform-width monospace glyphs on requestAnimationFrame with per-character
 * settle deadlines after loading completes; renders instantly for reduced motion.
 */
function ScrambleName({ text, active, prefersReducedMotion }) {
  const glyphRef = useRef(null);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    const el = glyphRef.current;
    if (!el) return;

    if (prefersReducedMotion) {
      el.textContent = text;
      return;
    }

    if (!active || hasPlayedRef.current) return;
    hasPlayedRef.current = true;

    const START_DELAY_MS = 380;
    const STEP_LOCK_MS = 165;
    const chars = Array.from(text);
    const nonSpaceDeadlines = [];
    let nonSpaceIdx = 0;
    for (let i = 0; i < chars.length; i++) {
      if (chars[i] === " ") {
        nonSpaceDeadlines.push(0);
      } else {
        nonSpaceDeadlines.push(START_DELAY_MS + (nonSpaceIdx + 1) * STEP_LOCK_MS);
        nonSpaceIdx += 1;
      }
    }

    const totalDuration = START_DELAY_MS + nonSpaceIdx * STEP_LOCK_MS + 45;
    const startTime = performance.now();
    let lastSwapTime = 0;
    let rafId = 0;

    const pickGlyph = () =>
      SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];

    const currentOutput = chars.map((ch) => (ch === " " ? " " : pickGlyph()));
    el.textContent = currentOutput.join("");

    const tick = (now) => {
      const elapsed = now - startTime;
      const shouldChurn = now - lastSwapTime >= 42;
      if (shouldChurn) {
        lastSwapTime = now;
      }

      let allLocked = true;
      for (let i = 0; i < chars.length; i++) {
        const target = chars[i];
        if (target === " ") {
          currentOutput[i] = " ";
          continue;
        }
        if (elapsed >= nonSpaceDeadlines[i]) {
          currentOutput[i] = target;
        } else {
          allLocked = false;
          if (shouldChurn) {
            currentOutput[i] = pickGlyph();
          }
        }
      }

      el.textContent = currentOutput.join("");

      if (allLocked || elapsed >= totalDuration) {
        el.textContent = text;
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      el.textContent = text;
    };
  }, [active, prefersReducedMotion, text]);

  return (
    <span className="relative inline-block" aria-label={text}>
      <span
        ref={glyphRef}
        aria-hidden="true"
        style={{ wordSpacing: "-0.26em" }}
        className="name-shimmer inline-block font-mono font-bold tracking-[-0.04em] tabular-nums whitespace-pre text-transparent bg-clip-text bg-gradient-to-r from-[#2DFCE9] via-[#00D2FF] via-50% to-[#2DFCE9] drop-shadow-[0_0_28px_rgba(0,229,212,0.38)]"
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 -bottom-1 h-[3px] rounded-full bg-gradient-to-r from-[#00E5D4] via-[#38BDF8] to-transparent opacity-80"
      />
    </span>
  );
}

export function Hero({ onOpenChat, chatOpen = false, onOrbReady, revealed = true }) {
  const sectionRef = useRef(null);
  const heroVisible = useVisible(sectionRef, "100px", true);
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (!el) return;
    const navHeight = document.querySelector(".site-nav")?.getBoundingClientRect().height ?? 68;
    const targetY = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - (navHeight - 1)));
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const ease = [0.22, 1, 0.36, 1];
  const enterState = revealed ? "visible" : "hidden";
  const revealItem = (delay = 0, y = 14) => ({
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.48, delay, ease },
    },
  });

  return (
    <section
      ref={sectionRef}
      id="about"
      data-hero-visible={heroVisible ? "true" : "false"}
      className="hero relative min-h-[100svh] flex flex-col justify-between overflow-hidden pt-[4.25rem] lg:pt-[4.25rem] pb-0"
      onPointerMove={(e) => {
        if (chatOpen) return;
        mx.set(e.clientX / window.innerWidth);
        my.set(e.clientY / window.innerHeight);
      }}
      onPointerLeave={(e) => {
        const rt = e.relatedTarget;
        if (rt instanceof Element && rt.closest("[data-floating-chat]")) return;
        mx.set(0.5);
        my.set(0.5);
      }}
    >
      <div className="grain" />
      <div className="grid-bg" />
      <div className="spot" />

      {/* Main Content Stage */}
      <div className="hero-stage-pad flex-1 flex items-center py-5 sm:py-8 lg:py-4">
        <div className="hero-grid w-full max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 items-center">
          {/* Left Column: High-Signal Positioning, CTAs & Proof */}
          <div className="content space-y-4 xl:space-y-6">
            <motion.div
              initial={false}
              variants={revealItem(0.05, 12)}
              animate={enterState}
              className="inline-flex items-center gap-2.5 max-w-full px-3.5 py-1.5 rounded-full border border-white/[0.1] bg-[#0D1117]/85 backdrop-blur-md"
            >
              <span className="relative flex size-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#CBD5E1] leading-snug">
                {PROFILE.status} · {PROFILE.location}
              </span>
            </motion.div>

            <motion.div
              initial={false}
              variants={revealItem(0.12, 16)}
              animate={enterState}
              className="space-y-2.5"
            >
              <h1 className="font-heading font-bold tracking-[-0.035em] text-[#E2E8F0] text-4xl sm:text-5xl lg:text-[clamp(2.85rem,4.5vw,4.35rem)] leading-[1.05]">
                Hi, I&apos;m{" "}
                <ScrambleName
                  text={PROFILE.name}
                  active={revealed}
                  prefersReducedMotion={Boolean(prefersReducedMotion)}
                />
                <span className="font-heading font-extrabold text-[#00E5D4] -ml-[0.06em]">.</span>
              </h1>

              <div className="flex items-center gap-2.5 font-mono text-sm sm:text-lg xl:text-xl font-semibold text-[#94A3B8]">
                <span className="text-[#00E5D4] select-none">/</span>
                <div className="relative h-[1.45em] overflow-hidden flex-1 min-w-0">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={PROFILE.roles[roleIndex]}
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                      transition={{ duration: 0.28, ease }}
                      className="block truncate text-[#F5F3EE]"
                    >
                      {PROFILE.roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            <motion.p
              initial={false}
              variants={revealItem(0.18, 14)}
              animate={enterState}
              className="editorial-copy text-[#94A3B8] text-[15px] sm:text-[16.5px] leading-[1.7] max-w-[54ch]"
            >
              {PROFILE.summary}
            </motion.p>

            {/* Primary CTA Row */}
            <motion.div
              initial={false}
              variants={revealItem(0.24, 14)}
              animate={enterState}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                type="button"
                onClick={onOpenChat}
                className="inline-flex items-center gap-2.5 whitespace-nowrap px-5 sm:px-6 py-3 rounded-xl bg-[#00E5D4] hover:bg-[#19F2E2] text-[#07090D] font-heading font-bold text-sm shadow-[0_8px_28px_rgba(0,229,212,0.22)] hover:shadow-[0_10px_34px_rgba(0,229,212,0.36)] active:scale-[0.98] transition-all duration-200"
              >
                <Bot size={17} className="shrink-0" />
                <span>Ask AI Assistant</span>
                <Sparkles size={14} className="opacity-75 shrink-0" />
              </button>

              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 whitespace-nowrap px-5 py-3 rounded-xl border border-white/15 bg-[#0D1117]/80 hover:border-[#00E5D4]/60 text-[#F5F3EE] hover:text-[#00E5D4] font-mono font-semibold text-xs uppercase tracking-wider active:scale-[0.98] transition-all duration-200"
              >
                <span>Explore Projects</span>
                <ArrowDown size={14} />
              </button>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-3 rounded-xl text-xs font-mono font-semibold uppercase tracking-wider text-[#94A3B8] hover:text-[#00E5D4] transition-colors"
              >
                <FileText size={14} />
                <span>Resume</span>
                <ExternalLink size={12} className="opacity-75" />
              </a>
            </motion.div>

            {/* 3-Column High-Signal Proof Strip */}
            <motion.div
              initial={false}
              variants={revealItem(0.3, 14)}
              animate={enterState}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2"
            >
              {PROOF_METRICS.map((item) => (
                <div
                  key={item.eyebrow}
                  className="group relative overflow-hidden rounded-xl border border-white/[0.09] bg-[#0D1117]/85 px-3.5 py-3 backdrop-blur-sm hover:border-[#00E5D4]/50 hover:bg-[#111924] transition-all duration-200"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#00E5D4]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#64748B]">
                    {item.eyebrow}
                  </span>
                  <span className="mt-1 block font-heading text-sm sm:text-[15px] font-bold text-[#F5F3EE] tracking-tight group-hover:text-[#00E5D4] transition-colors">
                    {item.value}
                  </span>
                  <span className="mt-0.5 block font-mono text-[10.5px] text-[#00E5D4]/90 truncate">
                    {item.sub}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Slim Utility Contact Row */}
            <motion.div
              initial={false}
              variants={revealItem(0.36, 12)}
              animate={enterState}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 font-mono text-xs text-[#94A3B8]"
            >
              <div className="inline-flex items-center gap-1.5 min-w-0">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#00E5D4] transition-colors truncate"
                >
                  <Mail size={13} className="text-[#00E5D4] shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="p-1 rounded-md text-[#64748B] hover:text-[#00E5D4] transition-colors"
                >
                  {copiedEmail ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                </button>
              </div>

              <span aria-hidden="true" className="hidden sm:inline text-white/15">
                |
              </span>

              <a
                href={`tel:+91${PROFILE.phoneRaw}`}
                aria-label={`Call ${PROFILE.phone}`}
                className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors whitespace-nowrap"
              >
                <Phone size={13} className="text-[#38BDF8] shrink-0" />
                <span>{PROFILE.phone}</span>
              </a>

              <span aria-hidden="true" className="hidden sm:inline text-white/15">
                |
              </span>

              <div className="inline-flex items-center gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-1.5 hover:text-[#F5F3EE] transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Skill Orb */}
          <motion.div
            initial={false}
            animate={
              revealed
                ? { opacity: 1, scale: 1 }
                : prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.94 }
            }
            transition={{ duration: 0.52, delay: 0.08, ease }}
            className="hero-visual w-full flex flex-col items-center justify-center overflow-visible"
          >
            <SkillOrb mx={mx} my={my} paused={chatOpen} onOrbReady={onOrbReady} />
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B] select-none text-center">
              Drag to orbit · Click any node to inspect
            </p>
          </motion.div>
        </div>
      </div>

      {/* Bottom Capabilities Marquee */}
      <div className="marquee relative z-10 w-full">
        <div className="track">
          {[...MARQUEE_TAGS, ...MARQUEE_TAGS, ...MARQUEE_TAGS].map((item, idx) => (
            <span key={idx}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
