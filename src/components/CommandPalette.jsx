import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Bot,
  Copy,
  Check,
  FileText,
  ArrowUpRight,
  Compass,
  FolderKanban,
  Terminal,
  X,
  CornerDownLeft,
} from "lucide-react";
import { PROFILE, PROJECTS } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon } from "./TechIcons";

function scrollToSection(id) {
  if (id === "about") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  const navHeight = document.querySelector(".site-nav")?.getBoundingClientRect().height ?? 68;
  const targetY = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - (navHeight - 1)));
  window.scrollTo({ top: targetY, behavior: "smooth" });
}

export function CommandPalette({
  isOpen,
  onClose,
  onOpenChat,
  onSelectProject,
}) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedId, setCopiedId] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  const handleClose = () => {
    setQuery("");
    setSelectedIndex(0);
    onClose();
  };

  const handleCopy = (value, id) => {
    navigator.clipboard?.writeText(value);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const baseCommands = useMemo(() => {
    const sections = [
      {
        id: "nav-about",
        group: "Navigate",
        label: "About & 3D Neural Core",
        meta: "Hero",
        keywords: "hero home top summary profile",
        icon: Compass,
        run: () => {
          scrollToSection("about");
          handleClose();
        },
      },
      {
        id: "nav-experience",
        group: "Navigate",
        label: "Experience — Dakini AI (Internship)",
        meta: "AI Engineer Intern",
        keywords: "work internship stt tts llm crm webhook my team",
        icon: Compass,
        run: () => {
          scrollToSection("experience");
          handleClose();
        },
      },
      {
        id: "nav-projects",
        group: "Navigate",
        label: "Flagship Projects",
        meta: "Case Studies",
        keywords: "rag retinopathy chatbot portfolio demo",
        icon: FolderKanban,
        run: () => {
          scrollToSection("projects");
          handleClose();
        },
      },
      {
        id: "nav-skills",
        group: "Navigate",
        label: "Tech Stack & Capabilities",
        meta: "25 Technologies",
        keywords: "python langchain langgraph pytorch fastapi mysql chromadb",
        icon: Terminal,
        run: () => {
          scrollToSection("skills");
          handleClose();
        },
      },
      {
        id: "nav-credentials",
        group: "Navigate",
        label: "Education & Certifications",
        meta: "Credentials",
        keywords: "degree be cse cgpa hugging face tcs hackerrank",
        icon: Compass,
        run: () => {
          scrollToSection("education-certificates");
          handleClose();
        },
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Contact & Recruiter Console",
        meta: "Hire / Reach Out",
        keywords: "email phone message hire interview",
        icon: Compass,
        run: () => {
          scrollToSection("contact");
          handleClose();
        },
      },
    ];

    const projectItems = PROJECTS.map((project, idx) => ({
      id: `proj-${project.id}`,
      group: "Projects",
      label: `${project.number}. ${project.title}`,
      meta: project.badge,
      keywords: `${project.category} ${project.technologies.join(" ")}`,
      icon: FolderKanban,
      run: () => {
        onSelectProject?.(idx);
        scrollToSection("projects");
        handleClose();
      },
    }));

    const actions = [
      {
        id: "act-ai",
        group: "Actions",
        label: "Open Gokul's AI Assistant",
        meta: "Interactive Q&A",
        keywords: "chat bot assistant gemini role fit jd",
        icon: Bot,
        run: () => {
          handleClose();
          onOpenChat?.();
        },
      },
      {
        id: "act-resume",
        group: "Actions",
        label: "View Resume PDF",
        meta: "External Link",
        keywords: "cv pdf download biodata",
        icon: FileText,
        external: true,
        run: () => {
          window.open(PROFILE.resumeUrl, "_blank", "noopener,noreferrer");
          handleClose();
        },
      },
      {
        id: "act-copy-email",
        group: "Actions",
        label: copiedId === "email" ? "Email Copied!" : `Copy Email (${PROFILE.email})`,
        meta: "Clipboard",
        keywords: "mail address gokul",
        icon: copiedId === "email" ? Check : Copy,
        keepOpen: true,
        run: () => handleCopy(PROFILE.email, "email"),
      },
      {
        id: "act-copy-phone",
        group: "Actions",
        label: copiedId === "phone" ? "Phone Copied!" : `Copy Phone (${PROFILE.phone})`,
        meta: "Clipboard",
        keywords: "call mobile number",
        icon: copiedId === "phone" ? Check : Copy,
        keepOpen: true,
        run: () => handleCopy(PROFILE.phoneRaw, "phone"),
      },
      {
        id: "act-github",
        group: "Links",
        label: "GitHub Profile",
        meta: "GOKUL05102003",
        keywords: "code repositories open source",
        icon: GithubIcon,
        external: true,
        run: () => {
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
          handleClose();
        },
      },
      {
        id: "act-linkedin",
        group: "Links",
        label: "LinkedIn Profile",
        meta: "gokulrajakumar",
        keywords: "network career profile",
        icon: LinkedinIcon,
        external: true,
        run: () => {
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
          handleClose();
        },
      },
    ];

    return [...actions, ...projectItems, ...sections];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [copiedId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = !q
      ? baseCommands
      : baseCommands.filter(
          (item) =>
            item.label.toLowerCase().includes(q) ||
            item.meta.toLowerCase().includes(q) ||
            item.group.toLowerCase().includes(q) ||
            item.keywords.toLowerCase().includes(q),
        );

    if (q) {
      return [
        ...matched,
        {
          id: "ask-ai-query",
          group: "AI Assistant",
          label: `Ask AI Assistant: "${query.trim()}"`,
          meta: "Instant Answer",
          icon: Bot,
          run: () => {
            const promptText = query.trim();
            handleClose();
            onOpenChat?.(null, promptText);
          },
        },
      ];
    }
    return matched;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseCommands, query]);

  const safeIndex = filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : 0;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === "Enter" && filtered[safeIndex]) {
        e.preventDefault();
        filtered[safeIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, filtered, safeIndex]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="cmd-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={handleClose}
            className="fixed inset-0 z-[90] bg-[#04060A]/80"
          />

          <div
            className="fixed inset-0 z-[92] flex items-start justify-center px-4 pt-[12vh] pointer-events-none"
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio Command Palette"
          >
            <motion.div
              key="cmd-dialog"
              initial={{ opacity: 0, scale: 0.96, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="pointer-events-auto w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0D1117] shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
            >
              {/* Search Bar */}
              <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
                <Search size={16} className="text-[#00E5D4] shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIndex(0);
                  }}
                  placeholder="Jump to section, copy email, inspect project, or ask AI..."
                  className="flex-1 bg-transparent text-sm text-[#F5F3EE] placeholder-[#64748B] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setSelectedIndex(0);
                    }}
                    className="p-1 text-[#94A3B8] hover:text-[#F5F3EE] rounded-md transition-colors"
                    aria-label="Clear search"
                  >
                    <X size={14} />
                  </button>
                )}
                <kbd className="hidden sm:inline-flex items-center rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-[#94A3B8]">
                  ESC
                </kbd>
              </div>

              {/* Command List */}
              <div className="max-h-[56vh] overflow-y-auto overscroll-contain p-2 space-y-1">
                {filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === safeIndex;
                  const showGroupHeader = idx === 0 || filtered[idx - 1].group !== item.group;

                  return (
                    <div key={item.id}>
                      {showGroupHeader && (
                        <div className="px-3 pt-2.5 pb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
                          {item.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={item.run}
                        className={`w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                          isActive
                            ? "bg-[#00E5D4]/12 text-[#F5F3EE] border border-[#00E5D4]/25"
                            : "text-[#CBD5E1] border border-transparent hover:bg-white/[0.04]"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`flex size-7 items-center justify-center rounded-lg border shrink-0 ${
                              isActive
                                ? "border-[#00E5D4]/40 bg-[#00E5D4]/15 text-[#00E5D4]"
                                : "border-white/[0.08] bg-white/[0.03] text-[#94A3B8]"
                            }`}
                          >
                            <Icon size={14} className="w-3.5 h-3.5" />
                          </span>
                          <span className="truncate text-xs sm:text-sm font-medium">{item.label}</span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono text-[10px] text-[#94A3B8]">{item.meta}</span>
                          {item.external ? (
                            <ArrowUpRight size={13} className="text-[#64748B]" />
                          ) : isActive ? (
                            <CornerDownLeft size={12} className="text-[#00E5D4]" />
                          ) : null}
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Footer Hints */}
              <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#07090D]/80 px-4 py-2.5 font-mono text-[10px] text-[#64748B]">
                <div className="flex items-center gap-3">
                  <span>↑↓ Navigate</span>
                  <span>↵ Execute</span>
                </div>
                <span>Press any prompt to ask AI Assistant</span>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
}
