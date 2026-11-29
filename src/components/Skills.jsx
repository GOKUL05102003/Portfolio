import { useState, useMemo, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ALL_SKILLS, SKILL_CATEGORIES } from "../data/portfolioData";
import { TechIcon } from "./TechIcons";
import {
  Search,
  X,
  Sparkles,
  Database,
  Code2,
  Globe,
  GitBranch,
  Layers,
  ChevronDown,
} from "lucide-react";

function SkillGlyph({ item, sizeClass = "size-5", fallbackSize = 20 }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setImgLoaded(true);
    }
  }, []);

  if (item.iconUrl && !imgFailed) {
    return (
      <div className={`relative ${sizeClass} flex items-center justify-center shrink-0`}>
        {!imgLoaded && (
          <div className="absolute inset-0 flex items-center justify-center opacity-50">
            <TechIcon name={item.officialLogo || ""} size={fallbackSize} />
          </div>
        )}
        <img
          ref={imgRef}
          src={item.iconUrl}
          alt={`${item.name} icon`}
          width={fallbackSize}
          height={fallbackSize}
          loading="lazy"
          decoding="async"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgFailed(true)}
          className={`${sizeClass} object-contain transition-opacity duration-200 ${
            imgLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
    );
  }

  return (
    <div className={`${sizeClass} flex items-center justify-center shrink-0`}>
      <TechIcon name={item.officialLogo || ""} size={fallbackSize} />
    </div>
  );
}

const DOMAIN_META = [
  {
    key: "Artificial Intelligence",
    layer: "LAYER 01",
    title: "Artificial Intelligence, RAG & Agents",
    countLabel: "Capabilities",
    icon: Sparkles,
    gridClass: "grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
    colSpanClass: "lg:col-span-12",
    defaultMobileOpen: true,
  },
  {
    key: "Web Technologies & APIs",
    layer: "LAYER 02",
    title: "Web Technologies & APIs",
    countLabel: "Capabilities",
    icon: Globe,
    gridClass: "grid-cols-2 md:grid-cols-2",
    colSpanClass: "lg:col-span-7",
    defaultMobileOpen: false,
  },
  {
    key: "Databases & Vector Stores",
    layer: "LAYER 03",
    title: "Databases & Vector Stores",
    countLabel: "Capabilities",
    icon: Database,
    gridClass: "grid-cols-2 md:grid-cols-1",
    colSpanClass: "lg:col-span-5",
    defaultMobileOpen: false,
  },
  {
    key: "Programming Languages",
    layer: "LAYER 04",
    title: "Programming Languages",
    countLabel: "Capabilities",
    icon: Code2,
    gridClass: "grid-cols-2 md:grid-cols-2",
    colSpanClass: "lg:col-span-7",
    defaultMobileOpen: false,
  },
  {
    key: "Tools & Version Control",
    layer: "LAYER 05",
    title: "Tools & Version Control",
    countLabel: "Capabilities",
    icon: GitBranch,
    gridClass: "grid-cols-2 md:grid-cols-2 lg:grid-cols-1",
    colSpanClass: "lg:col-span-5",
    defaultMobileOpen: false,
  },
];

const SHORT_TAB_LABELS = {
  ALL: "ALL STACK",
  "Artificial Intelligence": "AI & AGENTS",
  "Web Technologies & APIs": "WEB & APIS",
  "Databases & Vector Stores": "DATA & VECTORS",
  "Programming Languages": "LANGUAGES",
  "Tools & Version Control": "TOOLING",
};

function SkillSubContainer({ meta, items, forceExpanded = false }) {
  const Icon = meta.icon;
  const [focusedSkillName, setFocusedSkillName] = useState(items[0]?.name || "");
  const [mobileOpen, setMobileOpen] = useState(Boolean(meta.defaultMobileOpen));

  const isExpandedOnMobile = forceExpanded || mobileOpen;

  const activeItem =
    items.find((it) => it.name === focusedSkillName) ?? items[0] ?? null;

  return (
    <div
      className={`${meta.colSpanClass} rounded-2xl border border-white/[0.08] bg-[#0C1118] text-[#F5F3EE] p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5 shadow-lg hover:border-[#00E5D4]/30 transition-colors duration-200`}
    >
      <div>
        {/* Sub-Container Header (Tap to toggle on Mobile, Always Open on Desktop) */}
        <div
          onClick={() => {
            if (!forceExpanded && window.innerWidth < 768) {
              setMobileOpen((v) => !v);
            }
          }}
          className={`flex flex-wrap items-center justify-between gap-2.5 ${
            isExpandedOnMobile ? "border-b border-white/[0.08] pb-3.5 sm:pb-4 mb-4 sm:mb-5" : "md:border-b md:border-white/[0.08] md:pb-4 md:mb-5"
          } cursor-pointer md:cursor-default`}
        >
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="size-8 sm:size-9 rounded-xl border border-[#00E5D4]/30 bg-[#00E5D4]/10 text-[#00E5D4] flex items-center justify-center shrink-0">
              <Icon size={16} />
            </div>
            <div className="min-w-0">
              <span className="block font-mono text-[9px] sm:text-[9.5px] uppercase tracking-[0.18em] text-[#00E5D4]">
                {meta.layer}
              </span>
              <h3 className="font-heading text-sm sm:text-lg font-bold text-[#F5F3EE] truncate">
                {meta.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="rounded-full border border-white/10 bg-[#121822] px-2.5 sm:px-3 py-1 font-mono text-[9.5px] sm:text-[10px] text-[#94A3B8] tabular-nums">
              {items.length} {meta.countLabel}
            </span>
            {!forceExpanded && (
              <ChevronDown
                size={15}
                className={`md:hidden text-[#00E5D4] transition-transform duration-200 ${
                  isExpandedOnMobile ? "rotate-180" : "rotate-0"
                }`}
              />
            )}
          </div>
        </div>

        {/* Interactive Cards Grid (2-col compact on Mobile, full desktop grid on md+) */}
        <div
          className={`${
            isExpandedOnMobile ? "grid" : "hidden md:grid"
          } ${meta.gridClass} gap-2 sm:gap-3`}
        >
          {items.map((item) => {
            const isFocused = activeItem?.name === item.name;
            return (
              <button
                key={`${item.category}-${item.name}`}
                type="button"
                onMouseEnter={() => setFocusedSkillName(item.name)}
                onFocus={() => setFocusedSkillName(item.name)}
                onClick={() => setFocusedSkillName(item.name)}
                className={`text-left group flex items-center gap-2.5 sm:gap-3 rounded-xl border p-2.5 sm:p-3 transition-all duration-150 hover:-translate-y-0.5 ${
                  isFocused
                    ? "border-[#00E5D4]/60 bg-[#112029] shadow-[0_0_18px_rgba(0,229,212,0.12)]"
                    : "border-white/[0.08] bg-[#10161F] hover:border-[#00E5D4]/35 hover:bg-[#131C28]"
                }`}
              >
                <div className="size-8 sm:size-9 rounded-lg border border-[#00E5D4]/20 bg-[#07090D] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <SkillGlyph item={item} sizeClass="size-4 sm:size-5" fallbackSize={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-heading text-xs sm:text-[13.5px] font-bold text-[#F5F3EE] group-hover:text-[#00E5D4] transition-colors truncate">
                      {item.name}
                    </span>
                    {item.core && (
                      <span className="size-1.5 rounded-full bg-[#00E5D4] shrink-0" title="Core Production Stack" />
                    )}
                  </div>
                  <div className="hidden sm:block mt-0.5 font-mono text-[9.5px] text-[#94A3B8] truncate">
                    {item.usedIn || meta.key}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Matching Live Hover / Tap Inspector Strip inside EVERY Sub-Container */}
      {activeItem && (
        <div
          className={`${
            isExpandedOnMobile ? "flex" : "hidden md:flex"
          } rounded-xl border border-[#00E5D4]/25 bg-[#07090D]/90 px-3 sm:px-3.5 py-2 sm:py-2.5 flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <Layers size={13} className="text-[#00E5D4] shrink-0" />
            <span className="font-mono text-[10.5px] sm:text-[11px] font-bold text-[#00E5D4] shrink-0">
              {activeItem.name}:
            </span>
            <span className="text-[11px] sm:text-xs text-[#CBD5E1] truncate">
              {activeItem.tag}
            </span>
          </div>
          {activeItem.usedIn && (
            <span className="font-mono text-[9px] sm:text-[9.5px] uppercase tracking-wider text-[#94A3B8] shrink-0">
              Applied in {activeItem.usedIn}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [search, setSearch] = useState("");
  const searchInputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== "/") return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || document.activeElement?.getAttribute("contenteditable") === "true") {
        return;
      }
      const sectionEl = document.getElementById("skills");
      if (!sectionEl) return;
      const rect = sectionEl.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = { ALL: ALL_SKILLS.length };
    ALL_SKILLS.forEach((skill) => {
      counts[skill.category] = (counts[skill.category] || 0) + 1;
    });
    return counts;
  }, []);

  const visibleDomains = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DOMAIN_META.map((meta) => {
      const catSelected =
        selectedCategory === "ALL" ||
        meta.key.toLowerCase() === selectedCategory.toLowerCase();
      if (!catSelected) return { meta, items: [] };

      const items = ALL_SKILLS.filter((item) => {
        if (item.category !== meta.key) return false;
        if (!q) return true;
        return (
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          (item.tag && item.tag.toLowerCase().includes(q)) ||
          (item.usedIn && item.usedIn.toLowerCase().includes(q))
        );
      });

      const resolvedMeta =
        selectedCategory !== "ALL"
          ? { ...meta, colSpanClass: "lg:col-span-12", gridClass: "grid-cols-2 md:grid-cols-2 lg:grid-cols-3" }
          : meta;

      return { meta: resolvedMeta, items };
    }).filter((d) => d.items.length > 0);
  }, [selectedCategory, search]);

  const forceMobileOpen = selectedCategory !== "ALL" || search.trim().length > 0;

  return (
    <section
      id="skills"
      className="relative scroll-mt-20 py-16 sm:py-24 bg-[#F6F4EF] blueprint-paper-bg text-[#0F1419] border-t border-black/[0.08] overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.08] pb-4 mb-8 sm:mb-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#0D7A73] font-bold tabular-nums">
              03 / SKILLS &amp; ARCHITECTURE
            </span>
            <span className="size-1.5 rounded-full bg-[#0D7A73]" />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#716C64]">
            UNIFIED CAPABILITIES SYSTEM
          </span>
        </div>

        {/* Title Row */}
        <div className="mb-7 sm:mb-8 max-w-2xl">
          <h2 className="font-heading font-bold tracking-[-0.03em] text-3xl sm:text-5xl text-[#0F1419]">
            Technical{" "}
            <span className="font-serif italic font-normal text-[#0D7A73]">Capabilities</span>
          </h2>
          <p className="editorial-copy mt-3 text-[15px] sm:text-[17px] text-[#4B4842] max-w-[58ch]">
            Every capability layer — AI agents, backend APIs, data &amp; vector stores, programming languages, and tooling — organized inside one unified architectural system.
          </p>
        </div>

        {/* Unified Master Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-black/[0.12] bg-[#07090D] p-3.5 sm:p-6 lg:p-8 shadow-2xl space-y-4 sm:space-y-6"
        >
          {/* Controls Header (Horizontally Scrollable Tabs on Mobile so Zero Height Bloat) */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3.5 border-b border-white/[0.08] pb-4 sm:pb-5">
            <div className="no-scrollbar flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-0.5 sm:flex-wrap">
              {SKILL_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory.toLowerCase() === cat.toLowerCase();
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-[10px] sm:text-[10.5px] uppercase tracking-wider transition-all border hover:-translate-y-0.5 ${
                      isSelected
                        ? "bg-[#00E5D4] text-[#07090D] font-bold border-[#00E5D4]"
                        : "bg-[#0D1117] text-[#94A3B8] border-white/10 hover:border-[#00E5D4]/40 hover:text-[#F5F3EE]"
                    }`}
                  >
                    <span>{SHORT_TAB_LABELS[cat] || cat}</span>
                    <span
                      className={`text-[9.5px] tabular-nums ${
                        isSelected ? "text-[#07090D]/80" : "text-[#64748B]"
                      }`}
                    >
                      ({categoryCounts[cat] ?? 0})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full xl:w-72 shrink-0">
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Hover/tap any skill or search (/)..."
                aria-label="Search skills"
                className="w-full pl-9 pr-9 py-2 rounded-xl bg-[#0D1117] border border-white/10 text-xs font-mono text-[#F5F3EE] placeholder-[#64748B] focus:outline-none focus:border-[#00E5D4] transition-colors"
              />
              {search ? (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#94A3B8] hover:text-white"
                >
                  <X size={13} />
                </button>
              ) : (
                <kbd className="hidden xl:inline-flex absolute right-3 top-1/2 -translate-y-1/2 rounded border border-white/10 bg-[#07090D] px-1.5 py-0.5 font-mono text-[9.5px] text-[#64748B]">
                  /
                </kbd>
              )}
            </div>
          </div>

          {visibleDomains.length === 0 ? (
            <div className="rounded-2xl border border-white/[0.08] bg-[#0C1118] py-12 text-center space-y-3">
              <p className="font-mono text-xs text-[#94A3B8]">
                No technologies matched &ldquo;{search}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("ALL");
                }}
                className="rounded-xl border border-[#00E5D4]/30 bg-[#00E5D4]/10 px-4 py-1.5 font-mono text-xs font-semibold text-[#00E5D4] hover:bg-[#00E5D4] hover:text-[#07090D] transition-colors"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-5 items-stretch">
              {visibleDomains.map(({ meta, items }) => (
                <SkillSubContainer
                  key={meta.key}
                  meta={meta}
                  items={items}
                  forceExpanded={forceMobileOpen}
                />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
