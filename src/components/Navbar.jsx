import { useState, useEffect, useRef } from "react";
import { Menu, X, FileText, ArrowUpRight, Search } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon } from "./TechIcons";

const NAV_ITEMS = [
  { label: "ABOUT", id: "about" },
  { label: "EXPERIENCE", id: "experience" },
  { label: "PROJECTS", id: "projects" },
  { label: "SKILLS", id: "skills" },
  { label: "CREDENTIALS", id: "education-certificates" },
  { label: "CONTACT", id: "contact" },
];

export function Navbar({ revealed = true, onOpenCommandPalette }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [dark, setDark] = useState(true);
  const progressBarRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;

      // Update slim top scroll-progress hairline
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }

      if (!revealed || window.scrollY <= 10) {
        setScrolled(false);
        setActiveSection("about");
        setDark(true);
        return;
      }

      const sections = Array.from(
        document.querySelectorAll("#main-content > section"),
      ).reverse();
      const navEl = document.querySelector(".site-nav");
      const navBottom = navEl ? navEl.getBoundingClientRect().bottom : 68;
      const currentForTheme = sections.find(
        (section) => section.getBoundingClientRect().top <= navBottom + 2,
      );
      const themeId = currentForTheme?.id ?? "about";

      const docHeight = document.documentElement.scrollHeight;
      const isUnlockedMultiScreen = docHeight > window.innerHeight + 120;
      const atBottom =
        isUnlockedMultiScreen &&
        window.scrollY > 100 &&
        window.innerHeight + Math.ceil(window.scrollY) >= docHeight - 40;
      const currentForNav = atBottom
        ? sections[0]
        : sections.find((section) => section.getBoundingClientRect().top <= navBottom + 64);
      const activeId = currentForNav?.id ?? "about";
      const isScrolled = window.scrollY > 10;

      setScrolled(isScrolled);
      setActiveSection(activeId);
      const isDarkSection =
        !isScrolled ||
        themeId === "about" ||
        themeId === "experience" ||
        themeId === "education-certificates" ||
        themeId === "contact";
      setDark(isDarkSection);
    };

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true, capture: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("pageshow", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate, { capture: true });
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("pageshow", scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, [revealed]);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    setActiveSection(id);
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (!el) return;
      if (id === "about") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const navHeight = document.querySelector(".site-nav")?.getBoundingClientRect().height ?? 68;
      const offset = navHeight - 1;
      const targetY = Math.max(
        0,
        Math.round(el.getBoundingClientRect().top + window.scrollY - offset),
      );
      window.scrollTo({ top: targetY, behavior: "smooth" });
    });
  };

  const isDark = dark;

  return (
    <header
      className={`site-nav fixed top-0 left-0 right-0 z-40 transition-opacity duration-500 ease-out ${
        revealed ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      data-nav-elevated={scrolled}
      data-nav-theme={isDark ? "dark" : "light"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4 transition-colors duration-300">
        {/* Brand Identity */}
        <button
          type="button"
          onClick={() => scrollTo("about")}
          className="flex items-center gap-2.5 sm:gap-3 group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-xl shrink-0"
        >
          <div
            data-nav-brand-g="true"
            className={`relative size-9 rounded-xl border flex items-center justify-center font-heading font-bold text-base transition-all duration-200 shrink-0 ${
              isDark
                ? "bg-[#0D1117] border-white/15 text-[#00E5D4] group-hover:border-[#00E5D4]/60"
                : "bg-[#FFFFFF] border-black/10 text-[#0D7A73] shadow-sm group-hover:border-[#0D7A73]/50"
            }`}
          >
            <span>G</span>
          </div>

          <div className="flex flex-col whitespace-nowrap">
            <span
              className={`font-heading font-bold text-sm sm:text-[15px] tracking-tight transition-colors ${
                isDark ? "text-[#F5F3EE] group-hover:text-[#00E5D4]" : "text-[#0F1419] group-hover:text-[#0D7A73]"
              }`}
            >
              {PROFILE.name}
            </span>
            <span
              className={`font-mono text-[8.5px] xl:text-[9px] uppercase tracking-[0.14em] transition-colors ${
                isDark ? "text-[#94A3B8]" : "text-[#716C64]"
              }`}
            >
              AI Engineer
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-3.5 xl:gap-6 shrink-0">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`relative py-1 whitespace-nowrap font-mono text-[10.5px] xl:text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                  isActive
                    ? isDark
                      ? "text-[#00E5D4] font-semibold"
                      : "text-[#0D7A73] font-bold"
                    : isDark
                      ? "text-[#94A3B8] hover:text-[#F5F3EE]"
                      : "text-[#4B4842] hover:text-[#0F1419]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[1.5px] transition-transform duration-300 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  } ${isDark ? "bg-[#00E5D4]" : "bg-[#0D7A73]"}`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Command Palette + Social + Resume */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette (Ctrl or Cmd + K)"
            title="Command Palette (⌘K)"
            className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-xs font-mono transition-colors shrink-0 ${
              isDark
                ? "bg-[#0D1117] border-white/10 text-[#94A3B8] hover:text-[#F5F3EE] hover:border-white/25"
                : "bg-white border-black/10 text-[#4B4842] hover:text-[#0F1419] hover:border-black/25 shadow-xs"
            }`}
          >
            <Search size={13} className="shrink-0" />
            <span className="hidden xl:inline text-[10.5px]">Quick Jump</span>
            <kbd
              className={`hidden sm:inline-flex items-center rounded px-1.5 py-0.5 text-[9.5px] font-mono ${
                isDark ? "bg-white/[0.06] text-[#CBD5E1]" : "bg-[#F6F4EF] text-[#4B4842]"
              }`}
            >
              ⌘K
            </kbd>
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={`p-2 rounded-xl border transition-colors duration-200 shrink-0 ${
              isDark
                ? "bg-[#0D1117] border-white/10 text-[#94A3B8] hover:text-[#F5F3EE] hover:border-white/25"
                : "bg-white border-black/10 text-[#4B4842] hover:text-[#0F1419] hover:border-black/25"
            }`}
          >
            <GithubIcon className="w-4 h-4" />
            <span className="sr-only">GitHub</span>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={`p-2 rounded-xl border transition-colors duration-200 shrink-0 ${
              isDark
                ? "bg-[#0D1117] border-white/10 text-[#94A3B8] hover:text-[#38BDF8] hover:border-[#38BDF8]/40"
                : "bg-white border-black/10 text-[#4B4842] hover:text-[#0D7A73] hover:border-[#0D7A73]/40"
            }`}
          >
            <LinkedinIcon className="w-4 h-4" />
            <span className="sr-only">LinkedIn</span>
          </a>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden md:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors duration-200 ${
              isDark
                ? "bg-[#00E5D4]/10 border-[#00E5D4]/30 text-[#00E5D4] hover:bg-[#00E5D4] hover:text-[#07090D]"
                : "bg-[#0D7A73] border-[#0D7A73] text-white hover:bg-[#0A625C]"
            }`}
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span className="font-mono uppercase tracking-wider text-[10.5px]">Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80 shrink-0" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            className={`lg:hidden p-2 rounded-xl border transition-colors ${
              isDark
                ? "bg-[#0D1117] border-white/15 text-[#CBD5E1] hover:text-[#F5F3EE]"
                : "bg-white border-black/15 text-[#4B4842] hover:text-[#0F1419]"
            }`}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Slim 2px Scroll Progress Hairline */}
      <div className="absolute inset-x-0 bottom-0 h-[1.5px] bg-transparent overflow-hidden pointer-events-none">
        <div
          ref={progressBarRef}
          className={`h-full w-full origin-left transition-colors duration-300 ${
            isDark ? "bg-gradient-to-r from-[#00E5D4] to-[#38BDF8]" : "bg-[#0D7A73]"
          }`}
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden border-b px-6 py-5 space-y-2.5 shadow-2xl backdrop-blur-2xl transition-colors ${
            isDark
              ? "bg-[#0D1117]/[0.98] border-white/10"
              : "bg-[#F6F4EF]/[0.98] border-black/10"
          }`}
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={`block w-full text-left py-2 font-mono text-xs uppercase tracking-[0.18em] transition-colors ${
                activeSection === item.id
                  ? isDark
                    ? "text-[#00E5D4] font-bold"
                    : "text-[#0D7A73] font-bold"
                  : isDark
                    ? "text-[#94A3B8] hover:text-[#F5F3EE]"
                    : "text-[#4B4842] hover:text-[#0F1419]"
              }`}
            >
              {item.label}
            </button>
          ))}

          <div className="pt-3 border-t border-[var(--border-color)] flex flex-col gap-2.5">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border-color)] text-[var(--accent)] text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <FileText size={14} />
              <span>View Resume</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
