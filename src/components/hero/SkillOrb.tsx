import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { MotionValue } from "framer-motion";
import { useMediaQuery } from "../../hooks/use-media-query";
import { useVisible } from "../../hooks/use-visible";
import { DATA, ORDER, type SkillId } from "./skillOrbData";
import SkillOrbScene from "./SkillOrbScene";
import { SkillOrb2DFallback } from "./SkillOrb2DFallback";

class SceneBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override componentDidCatch() {
    this.props.onFailure();
  }

  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function SkillOrb({
  mx,
  my,
  paused = false,
  onOrbReady,
}: {
  mx: MotionValue<number>;
  my: MotionValue<number>;
  paused?: boolean;
  onOrbReady?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const labels = useRef<Partial<Record<SkillId, HTMLDivElement>>>({});
  const visible = useVisible(ref, "150px", true);
  const compact = useMediaQuery("(width < 1024px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [webglReady, setWebglReady] = useState(false);
  const [useCanvasFallback, setUseCanvasFallback] = useState(false);
  const [fallbackReady, setFallbackReady] = useState(false);
  const [selected, setSelected] = useState<SkillId>(ORDER[0]);
  const [hovered, setHovered] = useState<SkillId | null>(null);
  const [focusWithin, setFocusWithin] = useState(false);
  const readyCalledRef = useRef(false);
  const active = hovered ?? selected;

  const live = webglReady || (useCanvasFallback && fallbackReady);

  const notifyParentReady = useCallback(() => {
    if (!readyCalledRef.current) {
      readyCalledRef.current = true;
      onOrbReady?.();
    }
  }, [onOrbReady]);

  const markWebglReady = useCallback(() => {
    setWebglReady(true);
    setUseCanvasFallback(false);
    notifyParentReady();
  }, [notifyParentReady]);

  const markWebglFailed = useCallback(() => {
    setWebglReady(false);
    setUseCanvasFallback(true);
    notifyParentReady();
  }, [notifyParentReady]);

  const markFallbackReady = useCallback(() => {
    setFallbackReady(true);
    notifyParentReady();
  }, [notifyParentReady]);

  // If WebGL hasn't produced its first frame within 900ms (e.g. hardware acceleration off,
  // software block, or exhausted browser WebGL contexts), immediately switch to our
  // full 60fps interactive 3D-projected Canvas AI Core so the Hero Orb NEVER goes missing.
  useEffect(() => {
    if (webglReady || useCanvasFallback) return;
    const timer = window.setTimeout(() => {
      setUseCanvasFallback(true);
    }, 900);
    return () => window.clearTimeout(timer);
  }, [webglReady, useCanvasFallback]);

  const [userInteracted, setUserInteracted] = useState(false);
  const resumeTimerRef = useRef<number | null>(null);

  const registerUserActivity = useCallback(() => {
    setUserInteracted(true);
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      setUserInteracted(false);
    }, 12000);
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!live || !visible || hovered || focusWithin || userInteracted || paused || reducedMotion) return;
    const timer = window.setTimeout(() => {
      setSelected(ORDER[(ORDER.indexOf(selected) + 1) % ORDER.length] ?? ORDER[0]);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [focusWithin, hovered, live, paused, reducedMotion, selected, visible, userInteracted]);

  return (
    <div
      ref={ref}
      className="so-wrap skill-orb"
      onPointerDown={registerUserActivity}
      onFocus={() => {
        setFocusWithin(true);
        registerUserActivity();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false);
      }}
    >
      {!live && (
        <div className="skill-orb-art" aria-hidden="true">
          <span />
        </div>
      )}

      {!useCanvasFallback ? (
        <SceneBoundary onFailure={markWebglFailed}>
          <div className="so-canvas" style={{ opacity: webglReady ? 1 : 0 }}>
            <SkillOrbScene
              sel={selected}
              active={active}
              pick={setSelected}
              hover={setHovered}
              mx={mx}
              my={my}
              isMobile={compact}
              reducedMotion={reducedMotion}
              labels={labels}
              running={!paused && (!webglReady || visible)}
              onReady={markWebglReady}
              onFailure={markWebglFailed}
            />
          </div>
        </SceneBoundary>
      ) : (
        <div className="so-canvas" style={{ opacity: fallbackReady ? 1 : 0 }}>
          <SkillOrb2DFallback
            sel={selected}
            active={active}
            pick={setSelected}
            hover={setHovered}
            mx={mx}
            my={my}
            isMobile={compact}
            reducedMotion={reducedMotion}
            labels={labels}
            running={!paused && (!fallbackReady || visible)}
            onReady={markFallbackReady}
          />
        </div>
      )}

      {live && (
        <div className="skill-orb-labels">
          {ORDER.map((skill) => (
            <div
              key={skill}
              className="skill-orb-label"
              ref={(element) => {
                if (element) labels.current[skill] = element;
                else delete labels.current[skill];
              }}
            >
              <button
                type="button"
                aria-label={`${DATA[skill].label}: ${DATA[skill].sub}`}
                className={`so-tag ${skill === active ? "on" : ""}`}
                aria-pressed={skill === active}
                onClick={() => setSelected(skill)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setHovered(skill);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") setHovered(null);
                }}
              >
                <b>{DATA[skill].label}</b>
                <i>{DATA[skill].sub}</i>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
