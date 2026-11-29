import { ArrowRight, Cpu, Layers, Sparkles } from "lucide-react";

export interface PipelineStep {
  step: string;
  label: string;
  detail: string;
}

export interface ProjectSpecItem {
  label: string;
  value: string;
}

export interface ProjectForDiagram {
  id: string;
  number: string;
  title: string;
  badge?: string;
  category: string;
  tagline?: string;
  technologies: string[];
  pipeline?: PipelineStep[];
  specs?: ProjectSpecItem[];
}

function PipelineCard({ node, isEdge }: { node: PipelineStep; isEdge: boolean }) {
  return (
    <div
      className={`flex flex-col justify-between rounded-xl border px-2.5 py-2 sm:px-3 sm:py-2.5 shadow-md transition-colors ${
        isEdge
          ? "border-[#00E5D4]/45 bg-[#0A2226]/95"
          : "border-white/10 bg-[#0E1520]/95 hover:border-[#38BDF8]/35"
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="font-mono text-[9px] font-bold text-[#00E5D4] tabular-nums">
          {node.step}
        </span>
        <span
          className={`size-1.5 rounded-full ${isEdge ? "bg-[#00E5D4]" : "bg-[#38BDF8]/75"}`}
        />
      </div>
      <div className="font-heading text-[11px] sm:text-xs font-bold text-[#F5F3EE] leading-tight">
        {node.label}
      </div>
      <div className="mt-1 font-mono text-[8.5px] sm:text-[9.5px] text-[#94A3B8] leading-snug line-clamp-2">
        {node.detail}
      </div>
    </div>
  );
}

export function ProjectArchitectureDiagram({
  project,
  mode,
}: {
  project: ProjectForDiagram;
  mode: "architecture" | "specs";
}) {
  const steps = project.pipeline ?? [];
  const specs = project.specs ?? [];
  const topRow = steps.slice(0, 3);
  const bottomRow = steps.slice(3);

  if (mode === "specs") {
    return (
      <div className="absolute inset-0 flex flex-col justify-between bg-[#080C12] p-3 sm:p-4 text-[#F5F3EE] overflow-y-auto no-scrollbar">
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <Cpu size={13} className="text-[#00E5D4] shrink-0" />
            <span className="font-mono text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.16em] text-[#00E5D4] truncate">
              SYSTEM SPECIFICATIONS · {project.number}
            </span>
          </div>
          {project.badge && (
            <span className="rounded-full border border-[#00E5D4]/30 bg-[#00E5D4]/10 px-2 py-0.5 font-mono text-[8.5px] sm:text-[9.5px] font-semibold text-[#00E5D4] shrink-0">
              {project.badge}
            </span>
          )}
        </div>

        <div className="my-auto grid grid-cols-1 sm:grid-cols-2 gap-2 py-2">
          {specs.map((spec) => (
            <div
              key={spec.label}
              className="rounded-xl border border-white/[0.08] bg-[#0D131D] p-2.5 sm:p-3 hover:border-[#00E5D4]/30 transition-colors"
            >
              <span className="block font-mono text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.14em] text-[#64748B]">
                {spec.label}
              </span>
              <span className="mt-1 block font-heading text-xs sm:text-[13px] font-bold text-[#F5F3EE]">
                {spec.value}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-white/[0.08] pt-2 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <span className="font-mono text-[9px] uppercase tracking-wider text-[#64748B]">
            Verified Stack
          </span>
          <div className="flex flex-wrap gap-1">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-[#0D131D] px-1.5 py-0.5 font-mono text-[8.5px] sm:text-[9.5px] text-[#CBD5E1]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="absolute inset-0 flex flex-col justify-between bg-[#080C12] p-3 sm:p-4 text-[#F5F3EE] overflow-y-auto no-scrollbar"
      style={{
        backgroundImage: "radial-gradient(rgba(0, 229, 212, 0.12) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      {/* Top Banner */}
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Layers size={13} className="text-[#00E5D4] shrink-0" />
          <span className="font-mono text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.16em] text-[#00E5D4] truncate">
            DATA &amp; INFERENCE PIPELINE
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[9px] sm:text-[10px] text-[#94A3B8] shrink-0">
          <Sparkles size={10} className="text-[#38BDF8]" />
          {steps.length} Core Areas
        </span>
      </div>

      {/* Balanced Non-Overflowing 2-Row Flow Diagram Inside 16:10 Bezel */}
      <div className="my-auto flex flex-col justify-center gap-2 sm:gap-2.5 py-1.5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5">
          {topRow.map((node, idx) => (
            <div key={node.step} className="relative flex items-stretch gap-1.5">
              <div className="flex-1 min-w-0 flex [&>div]:flex-1">
                <PipelineCard node={node} isEdge={idx === 0} />
              </div>
              {idx < topRow.length - 1 && (
                <div className="hidden sm:flex items-center justify-center shrink-0 text-[#00E5D4]/75">
                  <ArrowRight size={13} />
                </div>
              )}
            </div>
          ))}
        </div>

        {bottomRow.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 sm:px-8">
            {bottomRow.map((node, idx) => (
              <div key={node.step} className="relative flex items-stretch gap-2">
                <div className="flex-1 min-w-0 flex [&>div]:flex-1">
                  <PipelineCard node={node} isEdge={idx === bottomRow.length - 1} />
                </div>
                {idx < bottomRow.length - 1 && (
                  <div className="hidden sm:flex items-center justify-center shrink-0 text-[#00E5D4]/75">
                    <ArrowRight size={13} />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pipeline Summary Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-2 shrink-0">
        <span className="font-mono text-[9px] sm:text-[9.5px] text-[#94A3B8] truncate max-w-[72%]">
          {project.tagline || project.category}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-wider text-[#00E5D4]">
          End-to-End Flow
        </span>
      </div>
    </div>
  );
}
