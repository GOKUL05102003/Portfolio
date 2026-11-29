import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MousePointer2,
  GitBranch,
  Bot,
  Eye,
  Cpu,
  X,
} from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import { LaptopMockup } from "./LaptopMockup";
import { ProjectLiveScreen } from "./ProjectLiveScreens";
import { ProjectArchitectureDiagram } from "./ProjectArchitectureDiagram";
import { GithubIcon } from "./TechIcons";
import { useMediaQuery } from "../hooks/use-media-query";
import { useVisible } from "../hooks/use-visible";

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

const showcaseQuery =
  "(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)";

const VIEW_MODE_TABS = [
  { id: "preview", label: "Interactive Preview", icon: Eye },
  { id: "architecture", label: "Pipeline Flow", icon: GitBranch },
  { id: "specs", label: "Tech Specs", icon: Cpu },
];

const PROJECT_AI_PROMPT = {
  "pdf-rag": "Voice-Interactive Document RAG Pipeline architecture?",
  retinopathy: "Hypertensive Retinopathy Classification details?",
  "ecommerce-chatbot": "Chatbot for E-commerce Website details?",
};

function projectScrollDistance(track, stage) {
  return Math.max(1, track.clientHeight - stage.clientHeight);
}

/* ────────────────────────────────────────────────────────────
   Desktop: pinned scroll-driven + prominent wide Studio Showcase
   ──────────────────────────────────────────────────────────── */
function DesktopShowcase({
  active,
  enabled,
  onChange,
  viewMode,
  onViewModeChange,
  onExpandPreview,
  onAskAi,
  requestedIndex,
  onClearRequestedIndex,
}) {
  const N = PROJECTS.length;
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const progressRef = useRef(null);
  const tabFillRefs = useRef([]);

  const visible = useVisible(trackRef, "200px", enabled);

  useEffect(() => {
    if (!enabled || !visible) return;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;

      const { top } = track.getBoundingClientRect();

      const projectTravel = projectScrollDistance(track, stage);
      const rawPosition = projectTravel > 0 ? clamp(-top / projectTravel) * (N - 1) : 0;
      const currentProject = Math.min(Math.max(0, N - 2), Math.floor(rawPosition));
      const transition = clamp((rawPosition - currentProject - 0.25) / 0.5);
      const position = currentProject + transition * transition * (3 - 2 * transition);

      const nextActive = clamp(Math.round(position), 0, N - 1);
      onChange(nextActive);

      tabFillRefs.current.forEach((fill, index) => {
        if (fill) {
          fill.style.transform = `scaleY(${clamp(1 - Math.abs(position - index))})`;
        }
      });

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${N > 1 ? position / (N - 1) : 1})`;
      }
    };

    const scheduleMeasure = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    window.addEventListener("resize", scheduleMeasure);
    return () => {
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
      cancelAnimationFrame(frame);
    };
  }, [N, enabled, onChange, visible]);

  const goTo = useCallback(
    (i) => {
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;
      const idx = clamp(i, 0, N - 1);
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const projectTravel = projectScrollDistance(track, stage);
      const target = trackTop + (N > 1 ? (idx / (N - 1)) * projectTravel : 0);
      window.scrollTo({ top: target, behavior: "smooth" });
    },
    [N],
  );

  useEffect(() => {
    if (!enabled || requestedIndex === null || requestedIndex === undefined) return;
    const timer = window.setTimeout(() => {
      goTo(requestedIndex);
      onClearRequestedIndex?.();
    }, 450);
    return () => window.clearTimeout(timer);
  }, [enabled, requestedIndex, goTo, onClearRequestedIndex]);

  useEffect(() => {
    if (!enabled || !visible) return;
    const onKeyDown = (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || document.querySelector("[role='dialog']")) {
        return;
      }
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= window.innerHeight * 0.55) {
        e.preventDefault();
        goTo(e.key === "ArrowRight" ? active + 1 : active - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enabled, visible, active, goTo]);

  const project = PROJECTS[clamp(active, 0, N - 1)] ?? PROJECTS[0];

  return (
    <div
      ref={trackRef}
      className="work-showcase relative"
      style={{ height: `calc(${100 + Math.max(0, N - 1) * 72}svh)` }}
    >
      <div ref={stageRef} className="sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-between">
        <div className="work-stage-layout relative mx-auto flex h-full w-full max-w-[1380px] flex-col px-6 lg:px-8 pt-[4.25rem] pb-3.5 z-10 justify-between">
          {/* Crisp Architectural Outlined Number */}
          <span
            key={`num-${active}`}
            aria-hidden="true"
            className="work-stage-number pointer-events-none absolute right-6 bottom-5 select-none font-heading font-black leading-none tracking-[-0.06em] text-[8.5rem] xl:text-[11.5rem] text-right transition-all duration-300"
            style={{
              color: "rgba(13, 122, 115, 0.08)",
              WebkitTextStroke: "2px rgba(13, 122, 115, 0.28)",
              zIndex: 0,
            }}
          >
            {project.number}
          </span>

          {/* Top Bar: Eyebrow + Direct Project Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.09] pb-3 z-10 shrink-0">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#0D7A73] font-bold tabular-nums">
                02 / CASE STUDIES
              </span>
              <span className="size-1.5 rounded-full bg-[#0D7A73]" />
              <span className="hidden xl:inline font-serif italic text-base text-[#4B4842]">
                Engineered Production Systems
              </span>
            </div>

            <div className="hidden lg:flex items-center gap-1.5 rounded-xl border border-black/[0.08] bg-white/90 p-1 shadow-xs">
              {PROJECTS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 font-mono text-[10.5px] font-semibold transition-colors ${
                    active === idx
                      ? "bg-[#0F1419] text-[#F6F4EF]"
                      : "text-[#4B4842] hover:text-[#0F1419]"
                  }`}
                >
                  <span className={active === idx ? "text-[#00E5D4] font-bold" : "text-[#0D7A73] font-bold"}>{p.number}</span>
                  <span className="max-w-[190px] truncate">{p.title}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white/80 px-2.5 py-1 font-mono text-xs tabular-nums text-[#0F1419]">
              <span className="font-bold text-[#0D7A73]">{project.number}</span>
              <span className="text-[#716C64]">/ {String(N).padStart(2, "0")}</span>
            </div>
          </div>

          {/* Main Grid: Rail (1) + Structured Dossier Card (4) + LARGE Studio Stage (7) */}
          <div className="work-stage-project grid min-h-0 flex-1 grid-cols-12 items-center gap-4 xl:gap-7 py-1 z-10">
            {/* Left Vertical Project Rail */}
            <nav
              aria-label="Projects rail"
              className="work-stage-rail col-span-1 flex h-full flex-col items-center justify-center gap-2 z-10"
            >
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => goTo(active - 1)}
                disabled={active === 0}
                className="grid size-8 place-items-center rounded-full border border-black/15 bg-white text-[#4B4842] transition-all hover:border-[#0D7A73] hover:text-[#0D7A73] hover:bg-white disabled:opacity-30 disabled:pointer-events-none shadow-2xs"
              >
                <ChevronUp size={15} />
              </button>

              {PROJECTS.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show project ${p.number}: ${p.title}`}
                  aria-current={active === i}
                  className="group/tab flex flex-col items-center gap-1.5 py-1 focus:outline-none"
                >
                  <span
                    className={`font-mono text-xs font-bold tabular-nums transition-colors duration-200 ${
                      active === i
                        ? "text-[#0D7A73] scale-110"
                        : "text-[#4B4842]/75 group-hover/tab:text-[#0F1419]"
                    }`}
                  >
                    {p.number}
                  </span>
                  <span className="work-stage-rail-meter relative h-11 w-[2.5px] overflow-hidden rounded-full bg-black/15">
                    <span
                      ref={(el) => {
                        tabFillRefs.current[i] = el;
                      }}
                      className="absolute inset-0 origin-top bg-[#0D7A73] transition-transform duration-75"
                      style={{ transform: `scaleY(${i === 0 ? 1 : 0})` }}
                    />
                  </span>
                </button>
              ))}

              <button
                type="button"
                aria-label="Next project"
                onClick={() => goTo(active + 1)}
                disabled={active === N - 1}
                className="grid size-8 place-items-center rounded-full border border-black/15 bg-white text-[#4B4842] transition-all hover:border-[#0D7A73] hover:text-[#0D7A73] hover:bg-white disabled:opacity-30 disabled:pointer-events-none shadow-2xs"
              >
                <ChevronDown size={15} />
              </button>
            </nav>

            {/* Structured Editorial Case Study Card (4 cols — Zero Empty Void) */}
            <div
              key={`details-${active}`}
              className="work-stage-details col-span-4 relative overflow-hidden rounded-2xl border border-black/[0.09] bg-white/95 p-4 sm:p-5 xl:p-6 shadow-[0_16px_42px_rgba(15,20,25,0.07)] flex min-w-0 flex-col justify-center z-10"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#0D7A73] via-[#00E5D4] to-transparent"
              />

              <div className="work-in flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <span className="rounded-lg bg-[#0F1419] px-2 py-0.5 font-mono text-[11px] font-bold text-[#00E5D4] tabular-nums">
                    {project.number}
                  </span>
                  <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#0D7A73] uppercase">
                    PROJECT
                  </span>
                </div>
                {project.badge && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0D7A73]/25 bg-[#0D7A73]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0D7A73]">
                    <span className="size-1.5 rounded-full bg-[#0D7A73]" />
                    {project.badge}
                  </span>
                )}
              </div>

              <h3 className="work-in mt-2.5 font-heading text-xl xl:text-[1.65rem] font-bold tracking-[-0.025em] text-[#0F1419] leading-[1.15]">
                {project.title}
              </h3>

              <p className="editorial-copy work-in mt-2 text-[13px] xl:text-[14px] text-[#4B4842] leading-[1.6]">
                {project.description}
              </p>

              {/* Full 2x2 Key Engineering Specs Grid */}
              {project.specs && project.specs.length > 0 && (
                <div className="work-in mt-3 grid grid-cols-2 gap-2">
                  {project.specs.slice(0, 4).map((sp) => (
                    <div
                      key={sp.label}
                      className="rounded-xl border border-black/[0.08] bg-[#F6F4EF]/85 px-2.5 py-2 hover:border-[#0D7A73]/40 hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <span className="block font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#716C64]">
                        {sp.label}
                      </span>
                      <span className="mt-0.5 block font-heading text-[11.5px] font-bold text-[#0F1419] truncate">
                        {sp.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tech Stack */}
              <div className="work-in mt-3 flex flex-wrap gap-1.5">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-black/[0.08] bg-[#F6F4EF] px-2 py-0.5 font-mono text-[10px] text-[#4B4842] hover:border-[#0D7A73]/50 hover:text-[#0D7A73] transition-colors duration-150"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="work-stage-actions work-in mt-3.5 pt-3 border-t border-black/[0.08] flex flex-wrap items-center gap-2">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0F1419] text-[#F6F4EF] font-mono text-[11px] font-semibold uppercase tracking-wider hover:bg-[#0D7A73] transition-colors duration-200 shadow-sm"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub Repo</span>
                  <ArrowUpRight size={13} />
                </a>

                {onAskAi && (
                  <button
                    type="button"
                    onClick={() =>
                      onAskAi(
                        null,
                        PROJECT_AI_PROMPT[project.id] || `Explain ${project.title} architecture`,
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-black/15 bg-white hover:border-[#0D7A73] text-[#0F1419] hover:text-[#0D7A73] font-mono text-[11px] font-semibold transition-colors shadow-2xs"
                  >
                    <Bot size={14} className="text-[#0D7A73]" />
                    <span>Ask AI About Project</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Wide Stage (7 cols) with Smooth Animated Switcher Bar Directly Above Laptop */}
            <div className="col-span-7 flex h-full flex-col items-center justify-center relative z-20">
              <div className="mb-3 flex items-center justify-center w-full">
                <div
                  role="tablist"
                  aria-label="Inspect project view mode"
                  className="inline-flex items-center gap-1 rounded-2xl border border-black/[0.12] bg-white p-1 shadow-sm"
                >
                  {VIEW_MODE_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isSelected = viewMode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => onViewModeChange(tab.id)}
                        className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-1.5 font-mono text-[11px] font-semibold transition-colors duration-200 ${
                          isSelected
                            ? "text-[#00E5D4]"
                            : "text-[#4B4842] hover:text-[#0F1419]"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="projectViewTabPill"
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            className="absolute inset-0 rounded-xl bg-[#0F1419] shadow-sm"
                          />
                        )}
                        <Icon size={13} className="relative z-10 shrink-0" />
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="work-stage-mockup w-full max-w-[940px]">
                <LaptopMockup
                  projects={PROJECTS}
                  activeProjectIndex={active}
                  openProgress={1}
                  lidAngle={0}
                  mouseTilt={{ x: 0, y: 0 }}
                  viewMode={viewMode}
                  onExpandPreview={onExpandPreview}
                />
              </div>
            </div>
          </div>

          {/* Footer Progress Hairline */}
          <div className="border-t border-black/[0.08] pt-3 pb-1 flex items-center justify-between gap-6 z-10 relative">
            <span className="flex items-center gap-2 font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#716C64] shrink-0">
              <MousePointer2 size={12} className="text-[#0D7A73]" />
              {active < N - 1 ? "Scroll, click top tabs, or use ←/→ keys" : "End of Flagship Projects"}
            </span>

            <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-black/10">
              <div
                ref={progressRef}
                className="absolute inset-0 origin-left bg-[#0D7A73]"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   Mobile / Tablet Carousel with Prominent External Mode Tabs
   ──────────────────────────────────────────────────────────── */
function MobileCarousel({
  active,
  enabled,
  onChange,
  viewMode,
  onViewModeChange,
  onExpandPreview,
  onAskAi,
  requestedIndex,
  onClearRequestedIndex,
}) {
  const scrollerRef = useRef(null);
  const N = PROJECTS.length;

  const goTo = useCallback((index, behavior = "smooth") => {
    const scroller = scrollerRef.current;
    const card = scroller?.children[index];
    if (!scroller || !card) return;
    scroller.scrollTo({
      left: card.offsetLeft - (scroller.clientWidth - card.offsetWidth) / 2,
      behavior,
    });
  }, []);

  useEffect(() => {
    if (!enabled || requestedIndex === null || requestedIndex === undefined) return;
    const timer = window.setTimeout(() => {
      goTo(requestedIndex);
      onClearRequestedIndex?.();
    }, 450);
    return () => window.clearTimeout(timer);
  }, [enabled, requestedIndex, goTo, onClearRequestedIndex]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!enabled || !scroller) return;

    const onScroll = () => {
      const center = scroller.scrollLeft + scroller.clientWidth / 2;
      let bestIndex = 0;
      let bestDistance = Infinity;
      Array.from(scroller.children).forEach((element, index) => {
        const card = element;
        const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
        if (distance < bestDistance) {
          bestIndex = index;
          bestDistance = distance;
        }
      });
      onChange(bestIndex);
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => scroller.removeEventListener("scroll", onScroll);
  }, [enabled, onChange]);

  return (
    <div className="work-carousel relative z-10 py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto border-b border-black/[0.08] pb-4 mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#0D7A73] font-bold tabular-nums">
              02 / CASE STUDIES
            </span>
            <span className="size-1.5 rounded-full bg-[#0D7A73]" />
          </div>
          <span className="font-mono text-xs tabular-nums text-[#0F1419]">
            <span className="font-bold text-[#0D7A73]">{PROJECTS[active]?.number}</span>
            <span className="text-[#716C64]"> / {String(N).padStart(2, "0")}</span>
          </span>
        </div>

        {/* Prominent Mobile Mode Switcher */}
        <div className="mt-4 flex justify-center">
          <div className="inline-flex items-center gap-1 rounded-xl border border-black/10 bg-white p-1 shadow-xs">
            {VIEW_MODE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onViewModeChange(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[10px] font-semibold transition-colors ${
                    isSelected
                      ? "bg-[#0F1419] text-[#00E5D4]"
                      : "text-[#4B4842]"
                  }`}
                >
                  <Icon size={12} />
                  <span>{tab.label.split(" ")[0]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto py-2 scroll-px-4"
      >
        {PROJECTS.map((p, i) => (
          <article
            key={p.id}
            data-active={active === i ? "" : undefined}
            className={`group shrink-0 snap-center w-[92%] sm:w-[82%] rounded-2xl border bg-white p-4 sm:p-6 transition-all duration-300 ${
              active === i
                ? "border-[#0D7A73]/40 shadow-[0_14px_38px_-10px_rgba(15,20,25,0.12)]"
                : "border-black/[0.08] shadow-xs opacity-90"
            }`}
          >
            <div className="pb-2">
              <LaptopMockup
                project={p}
                openProgress={1}
                lidAngle={0}
                viewMode={viewMode}
                onExpandPreview={onExpandPreview}
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold tracking-wider text-[#0D7A73] tabular-nums">
                PROJECT {p.number}
              </span>
              {p.badge && (
                <span className="rounded-full bg-[#0D7A73]/10 border border-[#0D7A73]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0D7A73]">
                  {p.badge}
                </span>
              )}
            </div>

            <h3 className="mt-2 font-heading text-xl sm:text-2xl font-bold text-[#0F1419]">
              {p.title}
            </h3>

            <p className="editorial-copy mt-2.5 text-[14.5px] sm:text-[15px] text-[#4B4842] leading-[1.68]">
              {p.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.technologies.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-black/[0.08] bg-[#F6F4EF] px-2 py-0.5 font-mono text-[10px] text-[#4B4842]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-black/[0.08] flex flex-wrap items-center gap-2.5">
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0F1419] text-[#F6F4EF] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#0D7A73] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub Repo</span>
                <ArrowUpRight size={13} />
              </a>

              {onAskAi && (
                <button
                  type="button"
                  onClick={() =>
                    onAskAi(
                      null,
                      PROJECT_AI_PROMPT[p.id] || `Explain ${p.title} architecture`,
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-black/15 bg-[#F6F4EF] text-[#0F1419] font-mono text-xs font-medium"
                >
                  <Bot size={13} className="text-[#0D7A73]" />
                  <span>Ask AI About Project</span>
                </button>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#716C64]">Swipe or tap dots</span>
          <div className="flex items-center gap-1.5">
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                aria-label={`Go to project ${p.number}`}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active === i ? "w-6 bg-[#0D7A73]" : "w-2 bg-black/20"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => goTo(Math.max(0, active - 1))}
            disabled={active === 0}
            className="grid size-9 place-items-center rounded-full border border-black/15 bg-white text-[#0F1419] disabled:opacity-30"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => goTo(Math.min(N - 1, active + 1))}
            disabled={active === N - 1}
            className="grid size-9 place-items-center rounded-full border border-black/15 bg-white text-[#0F1419] disabled:opacity-30"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function Projects({ onAskAi, requestedIndex = null, onClearRequestedIndex }) {
  const showcase = useMediaQuery(showcaseQuery);
  const [active, setActive] = useState(0);
  const [viewMode, setViewMode] = useState("preview");
  const [lightboxProject, setLightboxProject] = useState(null);

  useEffect(() => {
    if (!lightboxProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxProject]);

  const lightboxPortal =
    lightboxProject && typeof document !== "undefined"
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${lightboxProject.title} enlarged showcase`}
            onClick={() => setLightboxProject(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#04060A]/85 p-3 sm:p-6 overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[calc(100dvh-1.5rem)] flex flex-col rounded-2xl border border-[#00E5D4]/25 bg-[#0D1117] p-3 sm:p-5 shadow-[0_24px_80px_rgba(0,0,0,0.92)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 px-1 shrink-0 border-b border-white/[0.08] mb-3">
                <div className="min-w-0">
                  <span className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-widest text-[#00E5D4] block truncate">
                    {lightboxProject.category}
                  </span>
                  <h4 className="font-heading text-sm sm:text-base font-bold text-[#F5F3EE] truncate">
                    {lightboxProject.title}
                  </h4>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#07090D] p-1">
                    {VIEW_MODE_TABS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setViewMode(t.id)}
                        className={`px-2.5 py-1 rounded-lg font-mono text-[10px] font-semibold transition-colors ${
                          viewMode === t.id
                            ? "bg-[#00E5D4] text-[#07090D]"
                            : "text-[#94A3B8] hover:text-white"
                        }`}
                      >
                        {t.label.split(" ")[0]}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxProject(null)}
                    aria-label="Close preview"
                    className="size-8 rounded-full border border-white/15 bg-white/[0.08] text-[#F5F3EE] hover:border-[#00E5D4] hover:text-[#00E5D4] flex items-center justify-center transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 min-h-[260px] h-[min(64dvh,590px)] w-full overflow-hidden rounded-xl border border-white/10 bg-[#080C12]">
                {viewMode === "preview" ? (
                  <ProjectLiveScreen projectId={lightboxProject.id} expanded />
                ) : (
                  <ProjectArchitectureDiagram project={lightboxProject} mode={viewMode} />
                )}
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <section
      id="projects"
      className="relative scroll-mt-16 bg-[#F6F4EF] blueprint-paper-bg text-[#0F1419] border-t border-black/[0.08]"
    >
      <DesktopShowcase
        enabled={showcase}
        active={active}
        onChange={setActive}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onExpandPreview={setLightboxProject}
        onAskAi={onAskAi}
        requestedIndex={requestedIndex}
        onClearRequestedIndex={onClearRequestedIndex}
      />
      <MobileCarousel
        enabled={!showcase}
        active={active}
        onChange={setActive}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onExpandPreview={setLightboxProject}
        onAskAi={onAskAi}
        requestedIndex={requestedIndex}
        onClearRequestedIndex={onClearRequestedIndex}
      />
      {lightboxPortal}
    </section>
  );
}
