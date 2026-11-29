import { Lock, Maximize2 } from "lucide-react";
import { ProjectArchitectureDiagram, type PipelineStep, type ProjectSpecItem } from "./ProjectArchitectureDiagram";
import { ProjectLiveScreen } from "./ProjectLiveScreens";

export type ViewportMode = "preview" | "architecture" | "specs";

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  badge?: string;
  category: string;
  tagline: string;
  description: string;
  technologies: string[];
  github: string;
  liveDemo?: string;
  pipeline?: PipelineStep[];
  specs?: ProjectSpecItem[];
}

export interface LaptopMockupProps {
  project?: ProjectItem;
  projects?: ProjectItem[];
  activeProjectIndex?: number;
  lidAngle?: number;
  openProgress?: number;
  mouseTilt?: { x: number; y: number };
  viewMode?: ViewportMode;
  onExpandPreview?: (project: ProjectItem) => void;
  className?: string;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/**
 * Wide Silver Studio Laptop Mockup rendering crisp interactive Live UI Previews,
 * Architecture Pipelines, and System Specs.
 */
export function LaptopMockup({
  project,
  projects,
  activeProjectIndex = 0,
  lidAngle = 0,
  openProgress = 1,
  mouseTilt = { x: 0, y: 0 },
  viewMode = "preview",
  onExpandPreview,
  className = "",
}: LaptopMockupProps) {
  const currentProject = project ?? (projects ? projects[activeProjectIndex] : undefined);
  if (!currentProject) return null;

  const open = clamp01(openProgress);
  const parallaxWeight = smoothstep(0.7, 1, open);
  const parallaxY = mouseTilt.x * 6 * parallaxWeight;
  const parallaxX = -mouseTilt.y * 4 * parallaxWeight;
  const effectiveAngle = lidAngle + parallaxX;
  const use3D = Math.abs(effectiveAngle) > 0.01 || Math.abs(parallaxY) > 0.01;

  const url = currentProject.liveDemo
    ? currentProject.liveDemo.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `gokul-r.ai/projects/${currentProject.id}`;

  return (
    <div
      className={`laptop-mockup-wrapper relative w-full select-none ${className}`}
      style={use3D ? { perspective: "2200px", perspectiveOrigin: "50% 85%" } : undefined}
    >
      <div
        className="laptop-chassis relative mx-auto w-full"
        style={
          use3D
            ? {
                transformStyle: "preserve-3d",
                transform: `translateY(${(1 - open) * 28}px) scale(${0.95 + open * 0.05})`,
              }
            : undefined
        }
      >
        {/* Wide Lid (95% chassis width for clear large screen) */}
        <div
          data-laptop-lid
          className="relative mx-auto w-[96%] sm:w-[95%] origin-bottom"
          style={
            use3D
              ? {
                  transform: `rotateX(${effectiveAngle}deg) rotateY(${parallaxY}deg)`,
                  transformStyle: "preserve-3d",
                }
              : undefined
          }
        >
          {/* Aluminium edge */}
          <div
            className="relative rounded-[14px] sm:rounded-[20px] p-[2px] sm:p-[3px]"
            style={{
              background: "linear-gradient(180deg, #e4e6ea 0%, #b8bbc2 45%, #9a9da4 100%)",
              boxShadow: "0 1px 0 rgba(255,255,255,0.65) inset",
            }}
          >
            {/* Dark glass bezel */}
            <div className="relative rounded-[12px] sm:rounded-[17px] bg-[#07090D] p-[1.1%] ring-1 ring-black/60">
              <div className="absolute inset-x-0 top-0 z-30 mx-auto flex h-[9px] sm:h-[12px] w-[12%] items-center justify-center rounded-b-[7px] bg-[#07090D]">
                <div className="h-[3.5px] w-[3.5px] rounded-full bg-[#1a2433]" />
              </div>

              {/* Studio Display */}
              <div className="relative flex aspect-[16/10] w-full flex-col overflow-hidden rounded-[6px] sm:rounded-[8px] bg-[#080C12]">
                {/* Clean Chrome Top Strip */}
                <div className="flex h-[24px] sm:h-[28px] shrink-0 items-center justify-between gap-2 border-b border-white/[0.08] bg-[#0D1117] px-2.5 sm:px-3.5">
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-white/15" />
                    <span className="size-2 rounded-full bg-white/15" />
                    <span className="size-2 rounded-full bg-white/15" />
                  </div>

                  <div className="flex items-center gap-1.5 rounded-md bg-white/[0.04] border border-white/[0.08] px-2.5 py-0.5 max-w-[60%]">
                    <Lock size={8} className="shrink-0 text-[#00E5D4]" />
                    <span className="truncate font-mono text-[8.5px] sm:text-[9.5px] text-[#94A3B8]">
                      {url}
                    </span>
                  </div>

                  {onExpandPreview ? (
                    <button
                      type="button"
                      onClick={() => onExpandPreview(currentProject)}
                      aria-label={`Expand interactive preview for ${currentProject.title}`}
                      className="inline-flex items-center gap-1 font-mono text-[8.5px] sm:text-[9.5px] text-[#94A3B8] hover:text-[#00E5D4] transition-colors"
                    >
                      <Maximize2 size={10} />
                      <span className="hidden sm:inline">Expand</span>
                    </button>
                  ) : (
                    <span className="font-mono text-[8.5px] uppercase text-[#00E5D4]">
                      {currentProject.number}
                    </span>
                  )}
                </div>

                {/* Viewport Body */}
                <div className="relative min-h-0 flex-1 overflow-hidden">
                  {viewMode === "preview" ? (
                    <ProjectLiveScreen projectId={currentProject.id} />
                  ) : (
                    <ProjectArchitectureDiagram
                      project={currentProject}
                      mode={viewMode}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hinge */}
        <div
          className="relative z-10 mx-auto h-[5px] sm:h-[7px] w-[82%] rounded-b-[3px]"
          style={{ background: "linear-gradient(180deg, #2a2b2f 0%, #45474d 55%, #1c1d20 100%)" }}
        />

        {/* Base */}
        <div
          className="relative z-20 mx-auto -mt-[1px] h-[11px] sm:h-[15px] w-full rounded-t-[3px] rounded-b-[14px] sm:rounded-b-[20px]"
          style={{
            background:
              "linear-gradient(180deg, #f3f4f6 0%, #d5d7dc 28%, #b3b6bc 70%, #8e9198 100%)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -2px 3px rgba(0,0,0,0.18)",
          }}
        >
          <div
            className="absolute inset-x-0 top-0 mx-auto h-[45%] w-[15%] rounded-b-[10px]"
            style={{
              background: "linear-gradient(180deg, #a7aab0 0%, #c9cbd0 100%)",
              boxShadow: "inset 0 1px 2px rgba(0,0,0,0.25)",
            }}
          />
          <span className="absolute -bottom-[2px] left-[9%] h-[3px] w-[5%] rounded-full bg-[#2a2b2e]/70" />
          <span className="absolute -bottom-[2px] right-[9%] h-[3px] w-[5%] rounded-full bg-[#2a2b2e]/70" />
        </div>

        {/* Contact Shadows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[3%] -bottom-[6px] h-[10px] rounded-[50%] blur-[4px]"
          style={{ background: "rgba(0,0,0,0.26)", opacity: 0.5 + open * 0.5 }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-[4%] -bottom-[30px] h-[42px] blur-[18px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(15,20,25,0.20) 0%, rgba(15,20,25,0.07) 45%, transparent 72%)",
            opacity: 0.35 + open * 0.65,
          }}
        />
      </div>
    </div>
  );
}
