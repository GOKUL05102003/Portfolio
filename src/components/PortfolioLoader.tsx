import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface PortfolioLoaderProps {
  targetProgress: number;
  allAssetsLoaded: boolean;
  statusLabel: string;
  exiting: boolean;
  onReachHundred: () => void;
  onFinished: () => void;
}

const CONSTELLATION_NODES = [
  { id: "RAG", angle: -90, threshold: 1 },
  { id: "LLM", angle: -30, threshold: 17 },
  { id: "MCP", angle: 30, threshold: 34 },
  { id: "STT", angle: 90, threshold: 50 },
  { id: "TTS", angle: 150, threshold: 67 },
  { id: "CV", angle: 210, threshold: 84 },
];

const MIN_LOADER_MS = 1500;
const COMPLETE_HOLD_MS = 280;

/**
 * Kinetic Full-Site Neural Constellation Preloader:
 * - Synchronizes numeric %, 360° SVG arc, and 6 domain nodes 1:1 on requestAnimationFrame
 * - Guarantees minimum 1.5s choreographed boot AND waits for all full-page assets
 * - Unlocks via central shockwave pulse, horizontal laser seam split, and dual bevel shutters
 */
export function PortfolioLoader({
  targetProgress,
  allAssetsLoaded,
  statusLabel,
  exiting,
  onReachHundred,
  onFinished,
}: PortfolioLoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [displayProgress, setDisplayProgress] = useState(0);
  const [completedBurst, setCompletedBurst] = useState(false);

  const targetRef = useRef(targetProgress);
  const assetsReadyRef = useRef(allAssetsLoaded);
  const reachedHundredRef = useRef(false);
  const visualPctRef = useRef(0);

  targetRef.current = targetProgress;
  assetsReadyRef.current = allAssetsLoaded;

  useEffect(() => {
    const startTime = performance.now();
    let rafId = 0;
    let holdTimer = 0;

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const minTimelinePct = Math.min(100, (elapsed / MIN_LOADER_MS) * 100);
      const readyNow = assetsReadyRef.current && elapsed >= MIN_LOADER_MS;
      const desiredPct = readyNow
        ? 100
        : Math.min(95, minTimelinePct, Math.max(8, targetRef.current));

      const stepRate = readyNow ? 0.24 : 0.15;
      const next =
        desiredPct - visualPctRef.current < 0.25 && readyNow
          ? 100
          : visualPctRef.current + Math.max(0, desiredPct - visualPctRef.current) * stepRate;

      visualPctRef.current = Math.min(100, Math.max(visualPctRef.current, next));
      setDisplayProgress(visualPctRef.current);

      if (readyNow && visualPctRef.current >= 99.85 && !reachedHundredRef.current) {
        visualPctRef.current = 100;
        setDisplayProgress(100);
        setCompletedBurst(true);
        reachedHundredRef.current = true;
        holdTimer = window.setTimeout(() => {
          onReachHundred();
        }, COMPLETE_HOLD_MS);
        return;
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      if (holdTimer) window.clearTimeout(holdTimer);
    };
  }, [onReachHundred]);

  useEffect(() => {
    if (!exiting) return;
    const delay = prefersReducedMotion ? 260 : 680;
    const doneTimer = window.setTimeout(() => {
      onFinished();
    }, delay);
    return () => window.clearTimeout(doneTimer);
  }, [exiting, onFinished, prefersReducedMotion]);

  const cx = 140;
  const cy = 140;
  const orbitR = 96;
  const circumference = 2 * Math.PI * orbitR;
  const roundedPct = Math.min(100, Math.max(0, Math.round(displayProgress)));
  const exactOffset = (1 - displayProgress / 100) * circumference;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Gokul R Portfolio"
      className={`fixed inset-0 z-[9999] h-[100dvh] w-screen overflow-hidden overscroll-none select-none ${
        exiting ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Top Kinetic Shutter */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1/2 bg-[#07090D] transition-transform duration-[640ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          exiting ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="absolute inset-0 obsidian-grid-bg opacity-55" />
        {/* Architectural Corner Frame Top */}
        <div className="hidden sm:flex items-center justify-between px-8 pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
          <span className="inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[#00E5D4] animate-pulse" />
            SYS.BOOT // GOKUL.AI
          </span>
          <span className="tabular-nums text-[#94A3B8]">
            SYNC {String(roundedPct).padStart(3, "0")}%
          </span>
        </div>
        {/* Glowing Seam Edge */}
        <div
          className={`absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#00E5D4] to-transparent transition-all duration-300 ${
            exiting ? "opacity-100 scale-x-100" : completedBurst ? "opacity-90 scale-x-100" : "opacity-25 scale-x-50"
          }`}
        />
      </div>

      {/* Bottom Kinetic Shutter */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-[#07090D] transition-transform duration-[640ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          exiting ? "translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="absolute inset-0 obsidian-grid-bg opacity-55" />
        <div
          className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent transition-all duration-300 ${
            exiting ? "opacity-100 scale-x-100" : completedBurst ? "opacity-90 scale-x-100" : "opacity-25 scale-x-50"
          }`}
        />
        <div className="hidden sm:flex items-center justify-between px-8 pb-6 pt-[calc(50vh-3.5rem)] font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
          <span>VOICE AI · HYBRID RAG · MCP</span>
          <span>CHENNAI // IN</span>
        </div>
      </div>

      {/* Center Laser Seam Flash + Bioluminescent Radial Burst */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-transparent via-[#2DFCE9] to-transparent transition-all duration-500 ${
          exiting ? "opacity-0 scale-x-150" : completedBurst ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,229,212,0.16)_0%,rgba(56,189,248,0.05)_42%,transparent_68%)] transition-all duration-500 ${
          exiting ? "opacity-0 scale-125" : completedBurst ? "opacity-100 scale-105" : "opacity-90 scale-100"
        }`}
      />

      {/* Center Neural Constellation Core Stage */}
      <div
        className={`relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          exiting ? "opacity-0 scale-110" : "opacity-100 scale-100"
        }`}
      >
        <div className="relative size-60 sm:size-72 flex items-center justify-center">
          {/* Expanding Shockwave Halo at 100% */}
          {completedBurst && (
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-2 rounded-full border-2 border-[#00E5D4]/65 transition-all duration-500 ${
                exiting ? "scale-150 opacity-0" : "scale-105 opacity-75"
              }`}
            />
          )}

          <svg
            viewBox="0 0 280 280"
            className="size-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="synapseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2DFCE9" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
            </defs>

            {/* Outer rotating radar ring */}
            <circle
              cx={cx}
              cy={cy}
              r={124}
              fill="none"
              stroke="rgba(0, 229, 212, 0.2)"
              strokeWidth="1"
              strokeDasharray="4 7"
              className={prefersReducedMotion ? "" : "origin-center animate-[spin_22s_linear_infinite]"}
            />

            {/* Counter-rotating inner calibration ticks */}
            <circle
              cx={cx}
              cy={cy}
              r={74}
              fill="none"
              stroke="rgba(56, 189, 248, 0.16)"
              strokeWidth="1"
              strokeDasharray="2 8"
              className={prefersReducedMotion ? "" : "origin-center animate-[spin_14s_linear_infinite_reverse]"}
            />

            {/* Orbit base path */}
            <circle
              cx={cx}
              cy={cy}
              r={orbitR}
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="1.5"
            />

            {/* Exact 1:1 Synchronized Progress Arc */}
            <circle
              cx={cx}
              cy={cy}
              r={orbitR}
              fill="none"
              stroke="url(#synapseGrad)"
              strokeWidth="2.8"
              strokeLinecap="round"
              transform={`rotate(-90 ${cx} ${cy})`}
              strokeDasharray={circumference}
              strokeDashoffset={exactOffset}
            />

            {/* Hexagon Core Frame */}
            <polygon
              points={`${cx},${cy - 44} ${cx + 38},${cy - 22} ${cx + 38},${cy + 22} ${cx},${cy + 44} ${cx - 38},${cy + 22} ${cx - 38},${cy - 22}`}
              fill="rgba(13, 17, 23, 0.94)"
              stroke={roundedPct === 100 ? "#2DFCE9" : "rgba(0, 229, 212, 0.5)"}
              strokeWidth={roundedPct === 100 ? "2" : "1.6"}
            />

            {/* Connected Synapses & Skill Nodes */}
            {CONSTELLATION_NODES.map((node) => {
              const rad = (node.angle * Math.PI) / 180;
              const nx = cx + Math.cos(rad) * orbitR;
              const ny = cy + Math.sin(rad) * orbitR;
              const lit = displayProgress >= node.threshold;

              return (
                <g key={node.id}>
                  <line
                    x1={cx}
                    y1={cy}
                    x2={nx}
                    y2={ny}
                    stroke={lit ? "#00E5D4" : "rgba(255,255,255,0.08)"}
                    strokeWidth={lit ? "1.6" : "1"}
                    strokeDasharray={lit ? "none" : "2 4"}
                  />
                  <circle
                    cx={nx}
                    cy={ny}
                    r={lit ? 17.5 : 14}
                    fill={lit ? "#0C252D" : "#0D1117"}
                    stroke={lit ? "#00E5D4" : "rgba(255,255,255,0.16)"}
                    strokeWidth={lit ? "1.9" : "1"}
                  />
                  <text
                    x={nx}
                    y={ny + 3.5}
                    textAnchor="middle"
                    fill={lit ? "#2DFCE9" : "#64748B"}
                    fontSize="9"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.id}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Center Core Emblem + Exact Live Percentage */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-[#2DFCE9] via-[#00D2FF] to-[#60A5FA]">
              G
            </span>
            <span className="mt-0.5 font-mono text-[11px] font-bold text-[#F5F3EE] tabular-nums">
              {roundedPct}%
            </span>
          </div>
        </div>

        {/* Name & Creative Subtitle */}
        <div className="mt-3 space-y-1.5">
          <h1 className="font-heading text-xl sm:text-2xl font-bold tracking-[0.12em] text-[#F5F3EE] uppercase">
            Gokul R
          </h1>
          <p className="font-mono text-[10.5px] sm:text-xs uppercase tracking-[0.2em] text-[#00E5D4]">
            Think Beyond Limits · Engineer Beyond Expectations
          </p>
        </div>

        {/* Live Telemetry Step Indicator */}
        <div className="mt-5 w-[min(82vw,350px)] space-y-2">
          <div className="flex items-center justify-between rounded-xl border border-white/[0.1] bg-[#0D1117]/95 px-3.5 py-2 font-mono text-[10px] shadow-lg">
            <span className="inline-flex items-center gap-2 text-[#CBD5E1] truncate">
              <span
                className={`size-1.5 rounded-full shrink-0 ${
                  roundedPct === 100 ? "bg-emerald-400" : "bg-[#00E5D4] animate-pulse"
                }`}
              />
              <span className="truncate">{roundedPct === 100 ? "Neural Workspace Ready" : statusLabel}</span>
            </span>
            <span className="text-[#00E5D4] font-bold tabular-nums shrink-0 ml-2">
              {roundedPct === 100 ? "100% READY" : `${roundedPct}%`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
