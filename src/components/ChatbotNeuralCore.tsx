import { useEffect, useId, useRef, type RefObject } from "react";

interface OrbitEyeProps {
  className?: string;
  thinking?: boolean;
  mode?: "qa" | "jd";
  compact?: boolean;
  containerRef?: RefObject<HTMLElement | null>;
  onFirstFrame?: () => void;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

// Deterministic procedural radial iris striations for rich cyan/teal optical depth
const IRIS_FIBERS = Array.from({ length: 64 }, (_, i) => {
  const angle = (i / 64) * Math.PI * 2 + (i % 3 === 0 ? 0.015 : -0.01);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const innerR = 14.5 + (i % 4) * 1.4;
  const outerR = 36.2 + ((i * 7) % 5) * 0.45;
  return {
    x1: (120 + cos * innerR).toFixed(2),
    y1: (120 + sin * innerR).toFixed(2),
    x2: (120 + cos * outerR).toFixed(2),
    y2: (120 + sin * outerR).toFixed(2),
    opacity: i % 5 === 0 ? 0.58 : i % 2 === 0 ? 0.34 : 0.19,
    width: i % 4 === 0 ? 1.05 : 0.65,
    isAccent: i % 7 === 0,
  };
});

// Subtle outer calibrated tick marks on stationary metallic frame
const HUD_TICKS = Array.from({ length: 36 }, (_, i) => {
  const deg = i * 10;
  const rad = (deg * Math.PI) / 180;
  const major = i % 3 === 0;
  const rIn = major ? 93 : 95.5;
  const rOut = 99;
  return {
    x1: (120 + Math.cos(rad) * rIn).toFixed(2),
    y1: (120 + Math.sin(rad) * rIn).toFixed(2),
    x2: (120 + Math.cos(rad) * rOut).toFixed(2),
    y2: (120 + Math.sin(rad) * rOut).toFixed(2),
    opacity: major ? 0.48 : 0.2,
    width: major ? 1.2 : 0.75,
  };
});

/**
 * ORBIT — Minimal AI Observer Eye (100% Pure Inline SVG + Zero-Rerender rAF Tracking):
 * - Stationary dark metallic outer frame, HUD telemetry arcs & recessed optical chamber
 * - Only the clipped cyan/teal iris, dark pupil & iris specular highlights track pointer movement
 * - Tracks pointer movements across the entire chatbot wrapper relative to the eye's center
 * - Smoothly returns to neutral center when the pointer leaves the chatbot container
 */
export function ChatbotNeuralCore({
  className = "",
  thinking = false,
  mode = "qa",
  compact = false,
  containerRef,
  onFirstFrame,
}: OrbitEyeProps = {}) {
  const uid = useId().replace(/:/g, "");
  const ids = {
    chamberClip: `orbit-chamber-${uid}`,
    outerGlow: `orbit-outer-glow-${uid}`,
    metalBezel: `orbit-bezel-${uid}`,
    chamberBg: `orbit-chamber-bg-${uid}`,
    irisRadial: `orbit-iris-${uid}`,
    irisRing: `orbit-iris-ring-${uid}`,
    flareGrad: `orbit-flare-${uid}`,
  };

  const rootRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const irisGroupRef = useRef<SVGGElement | null>(null);

  const targetOffsetRef = useRef({ x: 0, y: 0 });
  const currentOffsetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    onFirstFrame?.();

    const reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const MAX_IRIS_OFFSET = 16.5;

    const applyTransform = (x: number, y: number) => {
      if (irisGroupRef.current) {
        irisGroupRef.current.setAttribute(
          "transform",
          `translate(${x.toFixed(2)}, ${y.toFixed(2)})`,
        );
      }
    };

    const getTrackingContainer = (): HTMLElement | null => {
      if (containerRef?.current) return containerRef.current;
      return (rootRef.current?.closest("[data-floating-chat]") as HTMLElement | null) ?? null;
    };

    const updateTargetFromPointer = (clientX: number, clientY: number) => {
      const eyeEl = svgRef.current ?? rootRef.current;
      if (!eyeEl) return;

      const eyeRect = eyeEl.getBoundingClientRect();
      if (!eyeRect.width || !eyeRect.height) return;

      const eyeCenterX = eyeRect.left + eyeRect.width * 0.5;
      const eyeCenterY = eyeRect.top + eyeRect.height * 0.5;

      const scope = getTrackingContainer();
      const scopeRect = scope?.getBoundingClientRect() ?? {
        left: 0,
        top: 0,
        right: window.innerWidth,
        bottom: window.innerHeight,
      };

      const rawDx = clientX - eyeCenterX;
      const rawDy = clientY - eyeCenterY;

      // Normalize independently to scope bounds around eye center so right-side chat tracking is crisp
      const spanX =
        rawDx >= 0
          ? Math.max(220, scopeRect.right - eyeCenterX)
          : Math.max(120, eyeCenterX - scopeRect.left);
      const spanY =
        rawDy >= 0
          ? Math.max(160, scopeRect.bottom - eyeCenterY)
          : Math.max(120, eyeCenterY - scopeRect.top);

      const nx = clamp(rawDx / spanX, -1, 1);
      const ny = clamp(rawDy / spanY, -1, 1);

      let tx = nx * MAX_IRIS_OFFSET;
      let ty = ny * MAX_IRIS_OFFSET;

      // Clamp strictly within circular chamber clearance
      const dist = Math.hypot(tx, ty);
      if (dist > MAX_IRIS_OFFSET) {
        const scale = MAX_IRIS_OFFSET / dist;
        tx *= scale;
        ty *= scale;
      }

      targetOffsetRef.current = { x: tx, y: ty };

      if (reducedMotion) {
        currentOffsetRef.current = { x: tx, y: ty };
        applyTransform(tx, ty);
      }
    };

    const resetToCenter = () => {
      targetOffsetRef.current = { x: 0, y: 0 };
      if (reducedMotion) {
        currentOffsetRef.current = { x: 0, y: 0 };
        applyTransform(0, 0);
      }
    };

    const scopeEl: HTMLElement | Window = getTrackingContainer() ?? window;

    const onPointerMove = (e: Event) => {
      const pe = e as PointerEvent;
      updateTargetFromPointer(pe.clientX, pe.clientY);
    };

    const onTouchMove = (e: Event) => {
      const te = e as TouchEvent;
      const touch = te.touches[0];
      if (touch) updateTargetFromPointer(touch.clientX, touch.clientY);
    };

    scopeEl.addEventListener("pointermove", onPointerMove, { passive: true });
    scopeEl.addEventListener("pointerdown", onPointerMove, { passive: true });
    scopeEl.addEventListener("touchstart", onTouchMove, { passive: true });
    scopeEl.addEventListener("touchmove", onTouchMove, { passive: true });
    scopeEl.addEventListener("mouseleave", resetToCenter);
    window.addEventListener("blur", resetToCenter);

    let rafId = 0;
    if (!reducedMotion) {
      let lastNow = performance.now();

      const tick = (now: number) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
        lastNow = now;

        const smooth = 1 - Math.exp(-dt * 12.5);
        const cur = currentOffsetRef.current;
        const tgt = targetOffsetRef.current;

        cur.x += (tgt.x - cur.x) * smooth;
        cur.y += (tgt.y - cur.y) * smooth;

        if (Math.abs(tgt.x - cur.x) < 0.02) cur.x = tgt.x;
        if (Math.abs(tgt.y - cur.y) < 0.02) cur.y = tgt.y;

        applyTransform(cur.x, cur.y);
        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      scopeEl.removeEventListener("pointermove", onPointerMove);
      scopeEl.removeEventListener("pointerdown", onPointerMove);
      scopeEl.removeEventListener("touchstart", onTouchMove);
      scopeEl.removeEventListener("touchmove", onTouchMove);
      scopeEl.removeEventListener("mouseleave", resetToCenter);
      window.removeEventListener("blur", resetToCenter);
    };
  }, [containerRef, onFirstFrame]);

  const primaryCyan = mode === "jd" ? "#20B8E8" : "#00E5D4";
  const secondaryTeal = mode === "jd" ? "#0D6E94" : "#0D7A73";

  return (
    <div
      ref={rootRef}
      className={`relative w-full h-full flex items-center justify-center overflow-hidden select-none ${className}`}
      title="ORBIT Optical AI Sensor — Observing Cursor"
    >
      {/* Subtle Static Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0, 229, 212, 0.10) 0%, rgba(12, 20, 29, 0.55) 48%, #070B10 92%)",
        }}
      />

      {/* Minimal Optical Status Badge (Hidden on Compact Mobile Header Portrait) */}
      {!compact && (
        <div className="pointer-events-none absolute top-2.5 left-2.5 right-2.5 z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#070B10]/85 px-2.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#8A9BAE]">
            <span
              className="size-1.5 rounded-full transition-colors duration-300"
              style={{
                backgroundColor: primaryCyan,
                boxShadow: `0 0 6px ${primaryCyan}`,
              }}
            />
            {thinking ? "ORBIT // SYNC" : "ORBIT // OPTIC"}
          </span>
        </div>
      )}

      {/* Centered, Balanced ORBIT Optical Eye SVG */}
      <svg
        ref={svgRef}
        id="orbit-eye-svg"
        viewBox="0 0 240 240"
        className="relative z-[2] w-[86%] h-[86%] max-w-[230px] max-h-[230px] block"
        preserveAspectRatio="xMidYMid meet"
        aria-label="ORBIT futuristic AI optical sensor tracking cursor"
      >
        <defs>
          {/* Soft Outer Sensor Halo */}
          <radialGradient id={ids.outerGlow} cx="50%" cy="50%" r="50%">
            <stop offset="52%" stopColor={primaryCyan} stopOpacity="0.16" />
            <stop offset="76%" stopColor="#0D7A73" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#070B10" stopOpacity="0" />
          </radialGradient>

          {/* Dark Metallic Housing Gradient */}
          <linearGradient id={ids.metalBezel} x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#1E2B3B" />
            <stop offset="48%" stopColor="#0E1520" />
            <stop offset="100%" stopColor="#070B11" />
          </linearGradient>

          {/* Deep Recessed Inner Optical Chamber */}
          <radialGradient id={ids.chamberBg} cx="50%" cy="50%" r="52%">
            <stop offset="0%" stopColor="#0A1B2A" />
            <stop offset="68%" stopColor="#050B14" />
            <stop offset="100%" stopColor="#020408" />
          </radialGradient>

          {/* Rich Cyan / Teal Textured Iris Base */}
          <radialGradient id={ids.irisRadial} cx="50%" cy="50%" r="50%">
            <stop offset="28%" stopColor="#020810" />
            <stop offset="44%" stopColor={primaryCyan} />
            <stop offset="68%" stopColor={secondaryTeal} />
            <stop offset="92%" stopColor="#05262E" />
            <stop offset="100%" stopColor="#031217" />
          </radialGradient>

          {/* Soft Outer Iris Halo */}
          <radialGradient id={ids.irisRing} cx="50%" cy="50%" r="50%">
            <stop offset="76%" stopColor={primaryCyan} stopOpacity="0" />
            <stop offset="92%" stopColor={primaryCyan} stopOpacity="0.42" />
            <stop offset="100%" stopColor="#00E5D4" stopOpacity="0" />
          </radialGradient>

          {/* Horizontal Anamorphic Specular Flare inside Iris */}
          <linearGradient id={ids.flareGrad} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor={primaryCyan} stopOpacity="0" />
            <stop offset="50%" stopColor="#E6FFFE" stopOpacity="0.88" />
            <stop offset="100%" stopColor={primaryCyan} stopOpacity="0" />
          </linearGradient>

          {/* Strict ClipPath Boundary Keeping Moving Iris & Pupil Inside Eye */}
          <clipPath id={ids.chamberClip}>
            <circle cx="120" cy="120" r="58" />
          </clipPath>
        </defs>

        {/* ============================================================
            1. STATIONARY OUTER METALLIC SENSOR FRAME & HUD TELEMETRY
           ============================================================ */}
        <g id="orbit-stationary-frame">
          <circle cx="120" cy="120" r="114" fill={`url(#${ids.outerGlow})`} />

          {/* Calibrated Outer Hairline Rings */}
          <circle
            cx="120"
            cy="120"
            r="102"
            fill="none"
            stroke="#1B2A3A"
            strokeWidth="0.9"
          />
          <circle
            cx="120"
            cy="120"
            r="84"
            fill="none"
            stroke={primaryCyan}
            strokeOpacity="0.16"
            strokeWidth="0.75"
          />

          {/* Subtle Segmented HUD Arcs Inspired by Cybernetic Aperture */}
          <circle
            cx="120"
            cy="120"
            r="90"
            fill="none"
            stroke={secondaryTeal}
            strokeOpacity="0.24"
            strokeWidth="8"
            strokeDasharray="46 28 18 42"
            transform="rotate(-25 120 120)"
          />
          <path
            d="M 38 72 A 96 96 0 0 0 42 174"
            fill="none"
            stroke={primaryCyan}
            strokeOpacity="0.68"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M 196 64 A 96 96 0 0 1 198 172"
            fill="none"
            stroke={primaryCyan}
            strokeOpacity="0.68"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Radial Precision Tick Marks */}
          {HUD_TICKS.map((tick, idx) => (
            <line
              key={idx}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke={primaryCyan}
              strokeOpacity={tick.opacity}
              strokeWidth={tick.width}
              strokeLinecap="round"
            />
          ))}

          {/* Dark Metallic Aperture Bezel Housing */}
          <circle
            cx="120"
            cy="120"
            r="69"
            fill={`url(#${ids.metalBezel})`}
            stroke="#29394D"
            strokeWidth="1.2"
          />
          {/* Segmented Inner Mechanical Notches */}
          <circle
            cx="120"
            cy="120"
            r="64"
            fill="none"
            stroke={primaryCyan}
            strokeOpacity="0.52"
            strokeWidth="2.2"
            strokeDasharray="36 8 24 10"
            transform="rotate(14 120 120)"
          />

          {/* Deep Optical Socket Surface */}
          <circle
            cx="120"
            cy="120"
            r="58.5"
            fill={`url(#${ids.chamberBg})`}
            stroke="#0C1F2B"
            strokeWidth="1.4"
          />
        </g>

        {/* ============================================================
            2. CLIPPED MOVING IRIS, PUPIL & IRIS CATCHLIGHTS
           ============================================================ */}
        <g clipPath={`url(#${ids.chamberClip})`}>
          <g id="orbit-iris-group" ref={irisGroupRef}>
            {/* Subtle Outer Iris Corona */}
            <circle cx="120" cy="120" r="41" fill={`url(#${ids.irisRing})`} />

            {/* Textured Cyan / Teal Iris Disc */}
            <circle
              cx="120"
              cy="120"
              r="38"
              fill={`url(#${ids.irisRadial})`}
              stroke="#03161C"
              strokeWidth="1.4"
            />

            {/* Procedural Radial Iris Fibers */}
            {IRIS_FIBERS.map((f, idx) => (
              <line
                key={idx}
                x1={f.x1}
                y1={f.y1}
                x2={f.x2}
                y2={f.y2}
                stroke={f.isAccent ? "#BFFCF6" : primaryCyan}
                strokeOpacity={f.opacity}
                strokeWidth={f.width}
                strokeLinecap="round"
              />
            ))}

            {/* Intricate Inner Iris Collarette Ring */}
            <circle
              cx="120"
              cy="120"
              r="22.5"
              fill="none"
              stroke={primaryCyan}
              strokeOpacity="0.48"
              strokeWidth="0.9"
              strokeDasharray="4 2.5 2 3"
            />

            {/* Dark Central Pupil */}
            <circle
              cx="120"
              cy="120"
              r="14.5"
              fill="#020408"
              stroke="#00E5D4"
              strokeOpacity="0.22"
              strokeWidth="0.8"
            />
            <circle cx="120" cy="120" r="11" fill="#010205" />

            {/* Iris Highlights & Subtle Horizontal Optical Streak */}
            <rect
              x="91"
              y="113.2"
              width="58"
              height="1.5"
              rx="0.75"
              fill={`url(#${ids.flareGrad})`}
              opacity="0.75"
            />
            <circle cx="128" cy="113.8" r="4.4" fill="#FFFFFF" opacity="0.95" />
            <circle cx="128" cy="113.8" r="7.5" fill={primaryCyan} opacity="0.26" />
            <circle cx="112.5" cy="127" r="1.5" fill="#7FF7EC" opacity="0.58" />
          </g>

          {/* Subtle Stationary Glass Socket Shadow Rim & Specular Rim Edge */}
          <circle
            cx="120"
            cy="120"
            r="58"
            fill="none"
            stroke="#020408"
            strokeOpacity="0.75"
            strokeWidth="4"
          />
          <path
            d="M 78 96 A 50 50 0 0 1 146 74"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.08"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>

        {/* Subtle Top-Right Diagonal Optical Frame Specular */}
        <line
          x1="158"
          y1="82"
          x2="188"
          y2="52"
          stroke="#BFFCF6"
          strokeOpacity="0.42"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="184" cy="56" r="2.2" fill="#FFFFFF" opacity="0.85" />
      </svg>
    </div>
  );
}
