import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "pointer" | "drag" | "text";

/**
 * Zero-Lag Precision AI Pointer:
 * - Follows exact hardware pointer coordinates at (x, y) with ZERO spring/magnetic lag
 * - Distinct geometric cyberpunk chevron + subtle corner target reticle on hover
 * - Adapts crisp high-contrast ink/teal palette dynamically across Dark Obsidian & Warm Blueprint sections
 */
export function PrecisionCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [pressed, setPressed] = useState(false);
  const [isLight, setIsLight] = useState(false);

  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      const ok = mq.matches;
      setEnabled(ok);
      document.documentElement.classList.toggle("has-precision-cursor", ok);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      document.documentElement.classList.remove("has-precision-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      const node = cursorRef.current;
      if (node) {
        // Direct 1:1 hardware lock — zero spring damping, zero magnetic drift
        node.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setVisible(true);

      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;

      const overDialog = Boolean(target.closest("[role='dialog']"));
      const inLight = !overDialog && Boolean(target.closest("#projects, #skills"));
      setIsLight(inLight);

      if (target.closest("input, textarea, select, [contenteditable='true']")) {
        setMode("text");
      } else if (target.closest(".so-canvas, [data-cursor='drag']")) {
        setMode("drag");
      } else if (target.closest("a, button, [role='button'], [role='tab'], summary, label")) {
        setMode("pointer");
      } else {
        setMode("default");
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled]);

  if (!enabled || !visible || mode === "text") {
    return null;
  }

  const primary = isLight ? "#0F1419" : "#F5F3EE";
  const accent = isLight ? "#0D7A73" : "#00E5D4";
  const strokeOutline = isLight ? "#FFFFFF" : "#07090D";

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[10000] will-change-transform"
      style={{ transform: "translate3d(-100px, -100px, 0)" }}
    >
      {/* Bespoke Geometric Precision ArrowTip */}
      <svg
        width="26"
        height="26"
        viewBox="0 0 26 26"
        className={`-translate-x-[3px] -translate-y-[2px] transition-transform duration-75 ${
          pressed ? "scale-90" : "scale-100"
        }`}
        style={{ filter: "drop-shadow(0 2px 6px rgba(0, 0, 0, 0.35))" }}
      >
        <path
          d="M3 2 L20 11 L12 13.5 L9.5 21.5 Z"
          fill={mode === "pointer" ? accent : primary}
          stroke={strokeOutline}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Inner glowing neural core diamond */}
        <circle
          cx="11.2"
          cy="11.8"
          r="1.6"
          fill={mode === "pointer" ? strokeOutline : accent}
        />
      </svg>

      {/* Non-Magnetic Razor Corner Target Brackets on Interactive Hover */}
      {mode === "pointer" && (
        <div
          className="absolute left-3.5 top-3.5 flex items-center gap-1 rounded-md border px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider whitespace-nowrap shadow-sm"
          style={{
            backgroundColor: isLight ? "rgba(255,255,255,0.94)" : "rgba(13,17,23,0.92)",
            borderColor: accent,
            color: accent,
          }}
        >
          <span
            className="size-1 rounded-full"
            style={{ backgroundColor: accent }}
          />
          <span>SELECT</span>
        </div>
      )}

      {/* 3D Orbit Prompt Pill over Interactive AI Core */}
      {mode === "drag" && (
        <div
          className="absolute left-4 top-3.5 flex items-center gap-1 rounded-md border px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider whitespace-nowrap shadow-md"
          style={{
            backgroundColor: "rgba(13,17,23,0.92)",
            borderColor: "#00E5D4",
            color: "#00E5D4",
          }}
        >
          <span>3D ORBIT</span>
        </div>
      )}
    </div>
  );
}
