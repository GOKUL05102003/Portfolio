import { ArrowUp } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#07090D] text-[#F5F3EE] border-t border-white/[0.08] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00E5D4]/45 to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          {/* Left: Identity & Location */}
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-heading font-bold text-lg tracking-tight text-[#F5F3EE]">
                {PROFILE.name}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-emerald-400">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                <span>{PROFILE.location}</span>
              </span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]">
              {PROFILE.role}
            </span>
          </div>

          {/* Center: Eye-Catching Two-Color Signature Statement */}
          <div className="flex flex-col lg:items-center text-left lg:text-center">
            <p className="font-heading text-base sm:text-xl font-bold tracking-tight leading-snug">
              <span className="text-[#F5F3EE]">Think Beyond Limits.</span>{" "}
              <span className="font-serif italic font-normal text-xl sm:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#00E5D4] via-[#38BDF8] to-[#00E5D4] drop-shadow-[0_0_16px_rgba(0,229,212,0.22)]">
                Engineer Beyond Expectations.
              </span>
            </p>
            <div className="mt-2 h-[2px] w-28 lg:mx-auto rounded-full bg-gradient-to-r from-[#F5F3EE]/40 via-[#00E5D4] to-[#38BDF8]" />
          </div>

          {/* Right: Copyright & Back to Top */}
          <div className="flex items-center justify-between lg:justify-end gap-5 font-mono text-xs text-[#64748B]">
            <span>
              © {new Date().getFullYear()} {PROFILE.name}
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0D1117] px-3.5 py-2 text-[11px] font-semibold text-[#CBD5E1] hover:border-[#00E5D4]/40 hover:text-[#00E5D4] transition-colors whitespace-nowrap"
            >
              <span>Back to top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
