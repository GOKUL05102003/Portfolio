import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, ExternalLink, ShieldCheck, Sparkles } from "lucide-react";
import { EDUCATION, CERTIFICATES } from "../data/portfolioData";

const ISSUER_BADGE_MAP = {
  "Hugging Face": { code: "HF", color: "text-amber-300 border-amber-400/25 bg-amber-400/10" },
  "TCS iON": { code: "TCS", color: "text-[#00E5D4] border-[#00E5D4]/25 bg-[#00E5D4]/10" },
  HackerRank: { code: "HR", color: "text-emerald-400 border-emerald-400/25 bg-emerald-400/10" },
  Skillup: { code: "SU", color: "text-sky-400 border-sky-400/25 bg-sky-400/10" },
};

const CORE_CS_FOCUS = ["AI Systems", "Deep Learning", "Data Structures", "DBMS & SQL"];

export function EducationCertificates() {
  const [primaryEdu, ...secondaryEdu] = EDUCATION;
  const targetGpa = Number.parseFloat(primaryEdu?.scoreNumeric || "8.14");
  const cardRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [animatedGpa, setAnimatedGpa] = useState(0);

  const radius = 32;
  const circ = 2 * Math.PI * radius;
  const progressRatio = Math.min(1, Math.max(0, animatedGpa / 10));
  const dashOffset = circ * (1 - progressRatio);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const id = window.setTimeout(() => setAnimatedGpa(targetGpa), 0);
      return () => window.clearTimeout(id);
    }

    let rafId = 0;
    const duration = 1150;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // Cubic ease-out for smooth animated fill & score count-up
      const eased = 1 - Math.pow(1 - t, 3);
      setAnimatedGpa(targetGpa * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, targetGpa]);

  return (
    <section
      id="education-certificates"
      className="relative scroll-mt-20 py-20 sm:py-28 bg-[#07090D] text-[#F5F3EE] border-t border-white/[0.08] overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 obsidian-grid-bg opacity-35" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4 mb-10 sm:mb-14">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#00E5D4] font-semibold tabular-nums">
              04 / CREDENTIALS
            </span>
            <span className="size-1.5 rounded-full bg-[#00E5D4]" />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#64748B]">
            EDUCATION &amp; VERIFIED CERTIFICATIONS
          </span>
        </div>

        {/* Title */}
        <div className="mb-12 max-w-3xl">
          <h2 className="font-heading font-bold tracking-[-0.03em] text-3xl sm:text-5xl text-[#F5F3EE]">
            Academic Foundation &amp;{" "}
            <span className="font-serif italic font-normal text-[#00E5D4]">Credentials</span>
          </h2>
        </div>

        {/* 12-Column Hierarchy: Academic Anchor + Credential Ledger */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
        >
          {/* Left Column (5 cols): Eye-Catching Animated B.E. CSE 8.14 Anchor + Schooling */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-[#94A3B8]">
              <GraduationCap size={17} className="text-[#00E5D4]" />
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold">
                Academic Qualifications
              </h3>
            </div>

            {primaryEdu && (
              <div
                ref={cardRef}
                className="group relative overflow-hidden rounded-2xl border border-[#00E5D4]/30 hover:border-[#00E5D4]/65 bg-gradient-to-br from-[#0F1B26] via-[#0D131D] to-[#0A0E14] p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-[0_18px_50px_rgba(0,0,0,0.55)] hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(0,229,212,0.14)] transition-all duration-300"
              >
                {/* Top Bioluminescent Accent Bar */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00E5D4] via-[#38BDF8] to-transparent"
                />
                {/* Ambient Corner Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-[#00E5D4]/10 blur-2xl group-hover:bg-[#00E5D4]/20 transition-colors"
                />

                {/* Header: Badge + Animated Circular 8.14 GPA Ring */}
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00E5D4]/35 bg-[#00E5D4]/12 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#00E5D4]">
                      <Sparkles size={11} />
                      {primaryEdu.level || "Undergraduate Degree"}
                    </span>
                    <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#94A3B8]">
                      First Class Distinction Track
                    </div>
                  </div>

                  {/* Radial Animated CGPA 8.14 Showcase Ring */}
                  <div className="relative flex size-[88px] items-center justify-center shrink-0">
                    {/* Soft Breathing Halo */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-1 rounded-full bg-[#00E5D4]/12 blur-md animate-pulse"
                    />
                    <svg viewBox="0 0 80 80" className="relative z-10 size-full -rotate-90" aria-hidden="true">
                      <circle
                        cx="40"
                        cy="40"
                        r={radius}
                        fill="rgba(7, 9, 13, 0.8)"
                        stroke="rgba(255, 255, 255, 0.08)"
                        strokeWidth="5"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r={radius}
                        fill="none"
                        stroke="url(#gpaRingGrad)"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={circ}
                        strokeDashoffset={dashOffset}
                      />
                      <defs>
                        <linearGradient id="gpaRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#00E5D4" />
                          <stop offset="100%" stopColor="#38BDF8" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center">
                      <span className="font-heading text-lg font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#2DFCE9] to-[#38BDF8] tabular-nums leading-none">
                        {animatedGpa.toFixed(2)}
                      </span>
                      <span className="mt-0.5 font-mono text-[8px] uppercase tracking-wider text-[#94A3B8]">
                        CGPA
                      </span>
                    </div>
                  </div>
                </div>

                {/* Degree Title & University */}
                <div className="relative z-10">
                  <h4 className="font-heading text-xl sm:text-2xl font-bold text-[#F5F3EE] group-hover:text-[#00E5D4] transition-colors leading-snug">
                    {primaryEdu.degree}
                  </h4>
                  <p className="editorial-copy mt-2 text-sm text-[#CBD5E1]/90">
                    {primaryEdu.institution}
                  </p>
                </div>

                {/* Focus Tags Strip */}
                <div className="relative z-10 pt-3 border-t border-white/[0.08] flex flex-wrap gap-1.5">
                  {CORE_CS_FOCUS.map((focus) => (
                    <span
                      key={focus}
                      className="rounded-lg border border-white/[0.08] bg-[#07090D]/85 px-2.5 py-1 font-mono text-[10px] text-[#94A3B8] hover:border-[#00E5D4]/40 hover:text-[#00E5D4] transition-colors"
                    >
                      {focus}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Compact Secondary Schooling Strip */}
            {secondaryEdu.length > 0 && (
              <div className="rounded-2xl border border-white/[0.08] bg-[#0D1117] divide-y divide-white/[0.07] overflow-hidden">
                {secondaryEdu.map((edu, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:px-5 flex items-center justify-between gap-4 hover:bg-white/[0.03] transition-colors"
                  >
                    <div className="min-w-0">
                      <h4 className="font-heading text-sm font-semibold text-[#E2E8F0] truncate">
                        {edu.degree}
                      </h4>
                      <p className="mt-0.5 text-xs text-[#94A3B8] truncate">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-lg border border-white/[0.08] bg-[#07090D] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#00E5D4] tabular-nums">
                      {edu.score}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column (7 cols): Verified Credential Ledger with Background 01-04 Watermarks */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2 text-[#94A3B8]">
              <div className="flex items-center gap-2">
                <Award size={17} className="text-[#00E5D4]" />
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold">
                  Industry Certifications
                </h3>
              </div>
              <span className="font-mono text-[10.5px] text-[#64748B] tabular-nums">
                {CERTIFICATES.length} Verified Credentials
              </span>
            </div>

            <div className="flex-1 rounded-2xl border border-white/[0.08] bg-[#0D1117] flex flex-col justify-between overflow-hidden shadow-xl">
              <div className="flex-1 grid grid-cols-1 divide-y divide-white/[0.07]">
                {CERTIFICATES.map((cert, idx) => {
                  const badge = ISSUER_BADGE_MAP[cert.issuer] || {
                    code: cert.issuer.slice(0, 3).toUpperCase(),
                    color: "text-[#00E5D4] border-[#00E5D4]/25 bg-[#00E5D4]/10",
                  };
                  const numStr = String(idx + 1).padStart(2, "0");

                  return (
                    <div
                      key={idx}
                      className="group relative overflow-hidden p-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.03] transition-all duration-200"
                    >
                      {/* Architectural Background 01-04 Watermark (Like Dakini Cards) */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none select-none absolute right-24 sm:right-32 top-1/2 -translate-y-1/2 font-heading text-5xl sm:text-6xl font-black tracking-tighter text-white/[0.04] group-hover:text-[#00E5D4]/[0.07] transition-colors"
                      >
                        {numStr}
                      </span>

                      <div className="relative z-10 flex items-start sm:items-center gap-4 min-w-0">
                        <div
                          className={`size-11 rounded-xl border flex items-center justify-center font-mono text-xs font-bold shrink-0 group-hover:scale-105 transition-transform ${badge.color}`}
                        >
                          {badge.code}
                        </div>

                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-heading text-base sm:text-[17px] font-bold text-[#F5F3EE] group-hover:text-[#00E5D4] transition-colors">
                              {cert.title}
                            </h4>
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#94A3B8] bg-white/[0.04] border border-white/[0.08] px-2 py-0.5 rounded-md">
                              <ShieldCheck size={10} className="text-[#00E5D4]" />
                              {cert.issuer}
                            </span>
                          </div>
                          <p className="text-xs sm:text-[13px] text-[#94A3B8]">
                            {cert.category}
                          </p>
                        </div>
                      </div>

                      {cert.certificateUrl && (
                        <a
                          href={cert.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative z-10 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#07090D] hover:border-[#00E5D4]/50 hover:bg-[#00E5D4] text-[#CBD5E1] hover:text-[#07090D] hover:-translate-y-0.5 px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all shrink-0 self-start sm:self-center"
                        >
                          <span>Verify</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Balanced Ledger Footer Strip */}
              <div className="border-t border-white/[0.08] bg-[#0A0E15] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#94A3B8] shrink-0">
                <span className="inline-flex items-center gap-1.5 text-[#00E5D4]">
                  <ShieldCheck size={12} />
                  All 4 Industry Credentials Verified
                </span>
                <span className="text-[#64748B]">
                  Hugging Face · TCS iON · HackerRank · Skillup
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
