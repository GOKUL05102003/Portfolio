import { useCallback, useEffect, useRef, useState } from "react";
import {
  Calendar,
  MapPin,
  ArrowRight,
  Bot,
  Sparkles,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  MousePointer2,
} from "lucide-react";
import { INTERNSHIPS } from "../data/portfolioData";
import { useMediaQuery } from "../hooks/use-media-query";
import { useVisible } from "../hooks/use-visible";

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

const pinnedQuery =
  "(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)";

function stageScrollDistance(track, stage) {
  return Math.max(1, track.clientHeight - stage.clientHeight);
}

/* ────────────────────────────────────────────────────────────
   Desktop: Pinned scroll-driven showcase (No left 1-2-3 rail,
   No top 01-02-03 pills, uniform non-overlapping card heights)
   ──────────────────────────────────────────────────────────── */
function DesktopPinnedExperience({ internship, active, enabled, onChange, onAskAi }) {
  const workstreams = internship.workstreams ?? [];
  const N = workstreams.length;
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const progressRef = useRef(null);

  const visible = useVisible(trackRef, "200px", enabled);

  useEffect(() => {
    if (!enabled || !visible || N === 0) return;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;

      const { top } = track.getBoundingClientRect();
      const travel = stageScrollDistance(track, stage);
      const rawPos = travel > 0 ? clamp(-top / travel) * (N - 1) : 0;
      const currentIdx = Math.min(Math.max(0, N - 2), Math.floor(rawPos));
      const transition = clamp((rawPos - currentIdx - 0.25) / 0.5);
      const position = currentIdx + transition * transition * (3 - 2 * transition);

      const nextActive = clamp(Math.round(position), 0, N - 1);
      onChange(nextActive);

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
      if (!track || !stage || N === 0) return;
      const idx = clamp(i, 0, N - 1);
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const travel = stageScrollDistance(track, stage);
      const target = trackTop + (N > 1 ? (idx / (N - 1)) * travel : 0);
      window.scrollTo({ top: target, behavior: "smooth" });
    },
    [N],
  );

  const ws = workstreams[clamp(active, 0, Math.max(0, N - 1))];
  if (!ws) return null;

  return (
    <div
      ref={trackRef}
      className="work-showcase relative"
      style={{ height: `calc(${100 + Math.max(0, N - 1) * 65}svh)` }}
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-between"
      >
        <div className="relative mx-auto flex h-full w-full max-w-[1340px] flex-col px-6 lg:px-8 pt-[4.5rem] pb-4 z-10 justify-between gap-2">
          {/* Header Eyebrow (Clean — no 01-02-03 pills at top) */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-3 shrink-0">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#00E5D4] font-semibold tabular-nums">
                01 / EXPERIENCE
              </span>
              <span className="size-1.5 rounded-full bg-[#00E5D4]" />
            </div>

            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#64748B]">
              {internship.company} · INTERNSHIP WORKSTREAMS
            </span>
          </div>

          {/* Section Title Row */}
          <div className="shrink-0">
            <h2 className="font-heading font-bold tracking-[-0.03em] text-2xl sm:text-3xl xl:text-4xl text-[#F5F3EE]">
              Production{" "}
              <span className="font-serif italic font-normal text-[#00E5D4]">Experience</span>
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
              Pinned internship showcase — scroll smoothly through {internship.company}&apos;s engineering workstreams.
            </p>
          </div>

          {/* Main Grid: Clean 5 + 7 Equal-Height Columns (No Left Spine Rail, Zero Overlap) */}
          <div className="grid min-h-0 flex-1 grid-cols-12 items-center gap-5 xl:gap-6 py-1">
            {/* Left Fixed Dakini AI Internship Identity Card (Adaptive Equal Height) */}
            <div className="col-span-5 h-[clamp(300px,51svh,425px)] rounded-2xl border border-white/[0.1] bg-[#0D1117] p-5 sm:p-6 flex flex-col justify-between shadow-xl hover:border-[#00E5D4]/35 transition-all duration-200 overflow-y-auto no-scrollbar">
              <div className="space-y-3.5 xl:space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  {internship.current && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                      <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Active Internship
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider bg-[#00E5D4]/10 text-[#00E5D4] border border-[#00E5D4]/25">
                    <Briefcase size={10} />
                    {internship.type || "Internship"}
                  </span>
                </div>

                <div>
                  <h3 className="font-heading text-2xl xl:text-[1.75rem] font-bold text-[#F5F3EE] tracking-tight">
                    {internship.company}
                  </h3>
                  <p className="font-mono text-sm font-medium text-[#00E5D4] mt-0.5">
                    {internship.role}
                  </p>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-white/[0.08] font-mono text-xs text-[#94A3B8]">
                  <div className="flex items-center gap-2.5">
                    <Calendar size={14} className="text-[#00E5D4] shrink-0" />
                    <span>{internship.period}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin size={14} className="text-[#38BDF8] shrink-0" />
                    <span>{internship.location}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.08]">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B] mb-2">
                    Internship Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {internship.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md text-[10.5px] font-mono bg-[#121821] text-[#CBD5E1] border border-white/[0.08] hover:border-[#00E5D4]/45 hover:text-[#00E5D4] transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {onAskAi && (
                <button
                  type="button"
                  onClick={() =>
                    onAskAi(null, "Tell me about Gokul's AI Engineer Internship at Dakini AI.")
                  }
                  className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#00E5D4]/30 bg-[#00E5D4]/10 hover:bg-[#00E5D4] text-[#00E5D4] hover:text-[#07090D] hover:-translate-y-0.5 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 shrink-0"
                >
                  <Bot size={14} />
                  <span>Ask AI About Internship</span>
                  <Sparkles size={12} />
                </button>
              )}
            </div>

            {/* Right Featured Workstream Card (Identical Height, Crisp 01/02/03 Index Inside Card) */}
            <div className="col-span-7">
              <div
                key={ws.id}
                className="work-in group/ws h-[clamp(300px,51svh,425px)] relative overflow-hidden rounded-2xl border border-[#00E5D4]/25 hover:border-[#00E5D4]/55 bg-gradient-to-br from-[#0F1824] via-[#0C121B] to-[#080C12] p-5 sm:p-6 xl:p-7 shadow-2xl flex flex-col justify-between transition-all duration-200"
              >
                {/* Top Bioluminescent Hairline Accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00E5D4] via-[#38BDF8] to-transparent opacity-80"
                />
                {/* Large Architectural Index Watermark Inside Top-Right */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute right-5 top-2 font-heading text-6xl xl:text-7xl font-black tracking-tighter text-white/[0.04]"
                >
                  {ws.number}
                </span>

                <div className="relative z-10 space-y-3 xl:space-y-4 overflow-y-auto no-scrollbar pr-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2">
                      <span className="inline-flex items-center justify-center rounded-lg bg-[#00E5D4] text-[#07090D] font-mono text-[11px] font-bold px-2 py-0.5 tabular-nums shadow-[0_0_16px_rgba(0,229,212,0.3)]">
                        {ws.number}
                      </span>
                      <span className="rounded-lg border border-[#00E5D4]/30 bg-[#00E5D4]/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#00E5D4]">
                        {ws.tag}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#64748B]">
                      {internship.company} Internship
                    </span>
                  </div>

                  <h4 className="font-heading text-xl sm:text-2xl font-bold text-[#F5F3EE] leading-snug group-hover/ws:text-[#00E5D4] transition-colors">
                    {ws.title}
                  </h4>

                  {/* Production Data Flow Strip */}
                  <div className="rounded-xl border border-white/[0.08] bg-[#07090D]/90 p-3 overflow-x-auto no-scrollbar">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[#64748B] mb-2">
                      Production Data Flow
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {ws.flow.map((node, nIdx) => (
                        <div key={node} className="flex items-center gap-1.5 shrink-0">
                          <span
                            className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold border transition-colors ${
                              nIdx === 0 || nIdx === ws.flow.length - 1
                                ? "border-[#00E5D4]/35 bg-[#00E5D4]/12 text-[#00E5D4]"
                                : node === "LLMs"
                                  ? "border-[#38BDF8]/45 bg-[#38BDF8]/12 text-[#38BDF8]"
                                  : "border-white/10 bg-[#0D1117] text-[#E2E8F0] hover:border-white/25"
                            }`}
                          >
                            {node}
                          </span>
                          {nIdx < ws.flow.length - 1 && (
                            <ArrowRight size={12} className="text-[#64748B] shrink-0" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="editorial-copy text-[13.5px] xl:text-[15px] text-[#CBD5E1] leading-[1.64]">
                    {ws.summary}
                  </p>
                </div>

                {/* Bottom Module Tech Pills & Subtle Step Dots */}
                <div className="relative z-10 pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 shrink-0 mt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {ws.tech.map((t) => (
                      <span
                        key={t}
                        className={`px-2.5 py-1 rounded-lg font-mono text-[10.5px] border transition-colors ${
                          t === "LLMs"
                            ? "border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8] font-semibold"
                            : "border-white/[0.08] bg-[#07090D] text-[#CBD5E1] hover:border-[#00E5D4]/40 hover:text-[#00E5D4]"
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {workstreams.map((mod, idx) => (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => goTo(idx)}
                        aria-label={`Jump to ${mod.title}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          active === idx ? "w-6 bg-[#00E5D4]" : "w-2 bg-white/20 hover:bg-white/40"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Scroll Progress Bar (Clear Breathing Space Below Equal Cards) */}
          <div className="border-t border-white/[0.08] pt-3 pb-1 flex items-center justify-between gap-6 shrink-0">
            <span className="flex items-center gap-2 font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#64748B] shrink-0">
              <MousePointer2 size={12} className="text-[#00E5D4]" />
              {active < N - 1
                ? "Scroll to explore next workstream"
                : "Continue scrolling to Flagship Projects"}
            </span>

            <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
              <div
                ref={progressRef}
                className="absolute inset-0 origin-left bg-[#00E5D4]"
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
   Mobile / Reduced-Motion View
   ──────────────────────────────────────────────────────────── */
function MobileExperienceCarousel({ internship, active, enabled, onChange, onAskAi }) {
  const workstreams = internship.workstreams ?? [];
  const N = workstreams.length;
  const scrollerRef = useRef(null);

  const goTo = useCallback((index) => {
    const scroller = scrollerRef.current;
    const card = scroller?.children[index];
    if (!scroller || !card) return;
    scroller.scrollTo({
      left: card.offsetLeft - (scroller.clientWidth - card.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!enabled || !scroller) return;
    const onScroll = () => {
      const center = scroller.scrollLeft + scroller.clientWidth / 2;
      let bestIdx = 0;
      let bestDist = Infinity;
      Array.from(scroller.children).forEach((el, idx) => {
        const dist = Math.abs(el.offsetLeft + el.offsetWidth / 2 - center);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      onChange(bestIdx);
    };
    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => scroller.removeEventListener("scroll", onScroll);
  }, [enabled, onChange]);

  return (
    <div className="work-carousel relative z-10 py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto border-b border-white/[0.08] pb-4 mb-6 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#00E5D4] font-semibold">
            01 / EXPERIENCE
          </span>
          <span className="size-1.5 rounded-full bg-[#00E5D4]" />
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#64748B]">
          INTERNSHIP
        </span>
      </div>

      {/* Company Internship Header */}
      <div className="rounded-2xl border border-white/[0.1] bg-[#0D1117] p-5 mb-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 mb-1.5">
              Active Internship
            </span>
            <h3 className="font-heading text-xl font-bold text-[#F5F3EE]">{internship.company}</h3>
            <p className="font-mono text-xs text-[#00E5D4]">{internship.role}</p>
          </div>
          <div className="font-mono text-[11px] text-[#94A3B8] space-y-1">
            <div className="flex items-center gap-1.5">
              <Calendar size={12} className="text-[#00E5D4]" />
              <span>{internship.period}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin size={12} className="text-[#38BDF8]" />
              <span>{internship.location}</span>
            </div>
          </div>
        </div>

        {onAskAi && (
          <button
            type="button"
            onClick={() => onAskAi(null, "Tell me about Gokul's AI Engineer Internship at Dakini AI.")}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#00E5D4]/30 bg-[#00E5D4]/10 text-[#00E5D4] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider"
          >
            <Bot size={14} />
            <span>Ask AI About Internship</span>
          </button>
        )}
      </div>

      {/* Equal-Height Mobile Cards */}
      <div
        ref={scrollerRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto py-1 scroll-px-4 items-stretch"
      >
        {workstreams.map((ws) => (
          <article
            key={ws.id}
            className="relative overflow-hidden shrink-0 snap-center w-[90%] sm:w-[78%] rounded-2xl border border-white/[0.1] bg-[#0D1117] p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <span className="inline-flex items-center justify-center rounded-md bg-[#00E5D4] text-[#07090D] font-mono text-[10.5px] font-bold px-2 py-0.5 tabular-nums">
                    {ws.number}
                  </span>
                  <span className="inline-block rounded-md border border-[#00E5D4]/30 bg-[#00E5D4]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#00E5D4]">
                    {ws.tag}
                  </span>
                </div>
                <span className="font-heading text-2xl font-black text-white/[0.07] tabular-nums">
                  {ws.number}
                </span>
              </div>

              <h4 className="font-heading text-lg font-bold text-[#F5F3EE]">{ws.title}</h4>

              <div className="rounded-xl border border-white/[0.06] bg-[#07090D] px-3 py-2 overflow-x-auto no-scrollbar">
                <div className="flex items-center gap-1.5 w-max">
                  {ws.flow.map((node, idx) => (
                    <div key={node} className="flex items-center gap-1.5 shrink-0">
                      <span className="px-2 py-0.5 rounded bg-[#121821] border border-white/10 font-mono text-[10px] text-[#E2E8F0]">
                        {node}
                      </span>
                      {idx < ws.flow.length - 1 && <ArrowRight size={11} className="text-[#64748B]" />}
                    </div>
                  ))}
                </div>
              </div>

              <p className="editorial-copy text-sm text-[#CBD5E1] leading-relaxed">{ws.summary}</p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/[0.06]">
              {ws.tech.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded-md font-mono text-[10px] bg-[#07090D] border border-white/[0.08] text-[#94A3B8]"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Controls */}
      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {workstreams.map((mod, i) => (
            <button
              key={mod.id}
              type="button"
              aria-label={`Go to ${mod.title}`}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all ${
                active === i ? "w-6 bg-[#00E5D4]" : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous workstream"
            onClick={() => goTo(Math.max(0, active - 1))}
            disabled={active === 0}
            className="grid size-9 place-items-center rounded-full border border-white/15 text-[#F5F3EE] disabled:opacity-30"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Next workstream"
            onClick={() => goTo(Math.min(N - 1, active + 1))}
            disabled={active === N - 1}
            className="grid size-9 place-items-center rounded-full border border-white/15 text-[#F5F3EE] disabled:opacity-30"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function Experience({ onAskAi }) {
  const pinnedEnabled = useMediaQuery(pinnedQuery);
  const [active, setActive] = useState(0);
  const internship = INTERNSHIPS[0];

  if (!internship) return null;

  return (
    <section
      id="experience"
      className="relative scroll-mt-16 bg-[#07090D] border-t border-white/[0.08]"
    >
      <DesktopPinnedExperience
        internship={internship}
        enabled={pinnedEnabled}
        active={active}
        onChange={setActive}
        onAskAi={onAskAi}
      />
      <MobileExperienceCarousel
        internship={internship}
        enabled={!pinnedEnabled}
        active={active}
        onChange={setActive}
        onAskAi={onAskAi}
      />
    </section>
  );
}
