import { useState } from "react";
import {
  FileText,
  Mic,
  Volume2,
  Pause,
  Play,
  ChevronDown,
  ChevronUp,
  Send,
  ShoppingBag,
  MessageSquare,
  CheckCircle2,
  ShieldCheck,
  Eye,
  Activity,
} from "lucide-react";

const RETINOPATHY_STAGES = [
  {
    grade: "GRADE 0",
    name: "Normal",
    prob: "0.4%",
    pct: 0.4,
    note: "Healthy retinal vessels and sharp optic disc margins",
    color: "#64748B",
  },
  {
    grade: "GRADE 1",
    name: "Mild",
    prob: "1.2%",
    pct: 1.2,
    note: "Mild arteriolar narrowing with early vessel wall changes",
    color: "#38BDF8",
  },
  {
    grade: "GRADE 2",
    name: "Moderate",
    prob: "96.8%",
    pct: 96.8,
    note: "Arteriovenous nicking, hemorrhages & cotton-wool spots",
    color: "#00E5D4",
  },
  {
    grade: "GRADE 3",
    name: "Severe",
    prob: "1.1%",
    pct: 1.1,
    note: "Extensive retinal exudates & microvascular abnormalities",
    color: "#F59E0B",
  },
  {
    grade: "GRADE 4",
    name: "Malignant",
    prob: "0.5%",
    pct: 0.5,
    note: "Marked optic disc edema with severe hypertensive changes",
    color: "#EF4444",
  },
];

function VoiceRagLiveScreen({ expanded = false }) {
  const [playingAudio, setPlayingAudio] = useState(false);
  const [showChunks, setShowChunks] = useState(true);

  return (
    <div
      className={`absolute inset-0 w-full h-full bg-[#F8FAFC] text-[#0F172A] flex flex-col overflow-hidden select-none ${
        expanded ? "text-sm" : "text-[10px] sm:text-xs"
      }`}
    >
      {/* Top Streamlit Document Intelligence Header */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 sm:px-4 py-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <div className="px-1.5 py-0.5 rounded-md bg-[#0F172A] text-[#00E5D4] font-mono text-[8.5px] font-bold shrink-0">
            STREAMLIT
          </div>
          <span className="font-heading font-bold text-[#0F172A] truncate text-[10.5px] sm:text-xs">
            Voice Document Intelligence · Hybrid RRF RAG
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="hidden sm:inline-flex items-center gap-1 rounded-md bg-teal-50 border border-teal-200 px-2 py-0.5 font-mono text-[8.5px] font-semibold text-teal-800">
            BM25 + ChromaDB → RRF
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 font-mono text-[8.5px] text-slate-700">
            <Mic size={9} className="text-teal-700" />
            STT · LCEL · TTS
          </span>
        </div>
      </div>

      {/* Streamlit Split Body */}
      <div className="flex-1 min-h-0 grid grid-cols-12 overflow-hidden">
        {/* Left Streamlit Sidebar: Document Intelligence, Retrieval & Recovery */}
        <div className="hidden sm:flex col-span-4 flex-col justify-between border-r border-slate-200 bg-slate-50 p-2.5 sm:p-3 overflow-y-auto">
          <div className="space-y-2.5">
            <div>
              <span className="font-mono text-[8px] uppercase tracking-wider text-slate-500 font-bold">
                1. Document Intelligence
              </span>
              <div className="mt-1 flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-2 shadow-2xs">
                <FileText size={13} className="text-teal-700 shrink-0" />
                <div className="min-w-0">
                  <div className="font-semibold text-[10px] text-slate-900 truncate">
                    packaging_spec.pdf
                  </div>
                  <div className="font-mono text-[8px] text-slate-500">
                    12p · 39 chunks + metadata
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <span className="font-mono text-[8px] uppercase tracking-wider text-slate-500 font-bold">
                2–3. Retrieval &amp; LLM LCEL
              </span>
              <div className="rounded-lg border border-slate-200 bg-white p-2 space-y-1 font-mono text-[8.5px]">
                <div className="flex items-center justify-between text-slate-700">
                  <span>Keyword + Vector</span>
                  <span className="text-teal-700 font-bold">BM25 + Chroma</span>
                </div>
                <div className="flex items-center justify-between text-slate-700">
                  <span>Fusion Ranker</span>
                  <span className="text-teal-700 font-bold">RRF Score</span>
                </div>
                <div className="flex items-center justify-between text-slate-700">
                  <span>Orchestration</span>
                  <span className="text-slate-900 font-semibold">Gemini · LCEL</span>
                </div>
              </div>
            </div>
          </div>

          {/* 5. Vector-Store Recovery Status */}
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 rounded-md bg-emerald-50 border border-emerald-200 px-2 py-1 font-mono text-[8px] text-emerald-800">
              <ShieldCheck size={10} className="shrink-0" />
              <span className="truncate">Vector-Store Recovery Ready</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-md bg-white border border-slate-200 px-2 py-1 font-mono text-[8px] text-slate-600">
              <CheckCircle2 size={10} className="text-teal-700 shrink-0" />
              <span>Source Transparency ON</span>
            </div>
          </div>
        </div>

        {/* Right Conversation & Voice AI Canvas */}
        <div className="col-span-12 sm:col-span-8 flex flex-col justify-between bg-white p-2.5 sm:p-3.5 overflow-y-auto">
          <div className="space-y-2">
            {/* 4. Voice Input STT */}
            <div className="flex justify-end">
              <div className="max-w-[88%] rounded-xl rounded-tr-xs bg-[#0F172A] px-3 py-1.5 text-white text-[10px] sm:text-[11px] shadow-xs">
                <div className="font-mono text-[7.5px] text-[#00E5D4] uppercase tracking-wider">
                  Speech-to-Text Query
                </div>
                How much of the packaging is fiber-based?
              </div>
            </div>

            {/* Source-Grounded Gemini + LangChain LCEL Answer + TTS + Source Transparency */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-2.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[8px] font-bold uppercase tracking-wider text-teal-800">
                  Gemini + LangChain LCEL Response
                </span>
                <span className="font-mono text-[8px] text-slate-500">
                  RRF Combined Rank #1
                </span>
              </div>

              <p className="text-[10.5px] sm:text-xs text-slate-800 leading-snug font-medium">
                Based on the uploaded PDF metadata, 100% of primary retail packaging is fiber-based (pp. 4, 6).
              </p>

              {/* 4. Text-to-Speech Output Bar */}
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
                <button
                  type="button"
                  onClick={() => setPlayingAudio((v) => !v)}
                  aria-label="Toggle TTS voice response playback"
                  className="size-6 rounded-full bg-[#0F172A] text-[#00E5D4] flex items-center justify-center shrink-0 hover:bg-teal-700 hover:text-white transition-colors"
                >
                  {playingAudio ? <Pause size={10} /> : <Play size={10} className="ml-0.5" />}
                </button>
                <div className="flex-1 flex items-center gap-0.5 h-3">
                  {[35, 68, 92, 55, 80, 100, 62, 85, 45, 72, 95, 50, 65, 40, 75, 55, 30].map(
                    (h, idx) => (
                      <span
                        key={idx}
                        className={`flex-1 rounded-full transition-all ${
                          playingAudio ? "bg-teal-600 animate-pulse" : "bg-teal-700/75"
                        }`}
                        style={{ height: `${h}%` }}
                      />
                    ),
                  )}
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[8px] text-slate-600 shrink-0">
                  <Volume2 size={10} className="text-teal-700" />
                  TTS 0:05
                </span>
              </div>

              {/* 5. Source Transparency Panel */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowChunks((v) => !v)}
                  className="flex w-full items-center justify-between rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[8.5px] font-semibold text-slate-700 hover:border-teal-600 transition-colors"
                >
                  <span>Source Transparency · BM25 + ChromaDB RRF Citations</span>
                  {showChunks ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                </button>

                {showChunks && (
                  <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    <div className="rounded-md border border-slate-200 bg-white px-2 py-1 font-mono text-[8px]">
                      <div className="flex justify-between text-teal-800 font-semibold">
                        <span>Chunk #14 · p.6 [RRF]</span>
                        <span>0.0328</span>
                      </div>
                      <p className="text-slate-600 truncate mt-0.5">
                        &ldquo;...100% fiber-based primary retail packaging...&rdquo;
                      </p>
                    </div>
                    <div className="rounded-md border border-slate-200 bg-white px-2 py-1 font-mono text-[8px]">
                      <div className="flex justify-between text-teal-800 font-semibold">
                        <span>Chunk #07 · p.4 [BM25+Vec]</span>
                        <span>0.0311</span>
                      </div>
                      <p className="text-slate-600 truncate mt-0.5">
                        &ldquo;...metadata verified zero plastic cartons...&rdquo;
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Composer */}
          <div className="mt-2 flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1">
            <span className="flex-1 font-sans text-[9.5px] text-slate-400 truncate">
              Ask PDF via text or Speech-to-Text microphone...
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-[#0F172A] px-2 py-1 font-mono text-[8.5px] font-semibold text-[#00E5D4]">
              <Mic size={9} />
              Voice STT
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function RetinopathyLiveScreen({ expanded = false }) {
  const [selectedStageIdx, setSelectedStageIdx] = useState(2); // Grade 2 Moderate
  const current = RETINOPATHY_STAGES[selectedStageIdx];

  return (
    <div
      className={`absolute inset-0 w-full h-full bg-[#090D14] text-[#F5F3EE] flex flex-col overflow-hidden select-none ${
        expanded ? "text-sm" : "text-[10px] sm:text-xs"
      }`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0D131D] px-3 sm:px-4 py-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Eye size={14} className="text-[#00E5D4] shrink-0" />
          <span className="font-heading font-bold text-[#F5F3EE] truncate text-[11px] sm:text-xs">
            Hypertensive Retinopathy Screening
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 font-mono text-[8.5px] sm:text-[9px]">
          <span className="rounded bg-[#00E5D4]/15 border border-[#00E5D4]/30 px-2 py-0.5 text-[#00E5D4] font-semibold">
            EfficientNet-B7 · PyTorch
          </span>
          <span className="hidden sm:inline rounded bg-white/[0.06] border border-white/10 px-2 py-0.5 text-emerald-400">
            96% Test Accuracy
          </span>
        </div>
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-12 gap-2.5 p-2.5 sm:p-3.5 overflow-y-auto">
        <div className="col-span-5 flex flex-col justify-between rounded-xl border border-white/10 bg-[#0D131D] p-2.5">
          <div className="flex items-center justify-between font-mono text-[8.5px] text-[#94A3B8]">
            <span>SCAN #HR-0241</span>
            <span className="text-emerald-400">OpenCV Verified</span>
          </div>

          <div className="my-auto py-2 flex items-center justify-center">
            <svg viewBox="0 0 140 140" className="size-24 sm:size-32" aria-label="Retinal fundus vessel scan preview">
              <defs>
                <radialGradient id="fundusGrad" cx="46%" cy="50%" r="52%">
                  <stop offset="0%" stopColor="#D97706" stopOpacity="0.95" />
                  <stop offset="55%" stopColor="#9A3412" stopOpacity="0.92" />
                  <stop offset="92%" stopColor="#431407" stopOpacity="0.98" />
                  <stop offset="100%" stopColor="#090D14" stopOpacity="1" />
                </radialGradient>
              </defs>
              <circle cx="70" cy="70" r="62" fill="url(#fundusGrad)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
              <circle cx="94" cy="68" r="11" fill="#FDE68A" opacity="0.82" />
              <path
                d="M94 68 C78 52, 56 44, 28 48 M94 68 C74 62, 50 66, 22 72 M94 68 C80 84, 58 96, 32 98 M94 68 C90 46, 86 30, 74 18 M94 68 C90 92, 82 108, 70 122"
                stroke="#7C2D12"
                strokeWidth="2.1"
                strokeLinecap="round"
                fill="none"
                opacity="0.72"
              />
              <path
                d="M66 50 C54 38, 42 32, 34 26 M58 84 C46 90, 38 102, 28 110"
                stroke="#9A3412"
                strokeWidth="1.3"
                strokeLinecap="round"
                fill="none"
                opacity="0.65"
              />
              <circle cx="58" cy="64" r="18" fill="none" stroke="#00E5D4" strokeWidth="1" strokeDasharray="3 3" opacity="0.8" />
            </svg>
          </div>

          <div className="space-y-1 border-t border-white/[0.08] pt-2 font-mono text-[8.5px] text-[#94A3B8]">
            <div className="flex justify-between">
              <span>Pipeline</span>
              <span className="text-[#F5F3EE]">OpenCV + NumPy</span>
            </div>
            <div className="flex justify-between">
              <span>Backbone</span>
              <span className="text-[#00E5D4]">EfficientNet-B7</span>
            </div>
          </div>
        </div>

        <div className="col-span-7 flex flex-col justify-between gap-2">
          <div className="rounded-xl border border-[#00E5D4]/30 bg-[#0D1A22] p-2.5 sm:p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 font-mono text-[8.5px] uppercase tracking-wider text-[#00E5D4]">
                <Activity size={10} />
                {current.grade} Classification
              </span>
              <span className="font-mono text-xs sm:text-sm font-bold text-[#00E5D4] tabular-nums">
                {current.prob}
              </span>
            </div>
            <div className="mt-1 font-heading text-sm sm:text-base font-bold text-[#F5F3EE]">
              {current.name} Retinopathy
            </div>
            <p className="mt-0.5 text-[9.5px] sm:text-[10.5px] text-[#94A3B8] leading-snug">
              {current.note}
            </p>
          </div>

          <div className="flex-1 rounded-xl border border-white/10 bg-[#0D131D] p-2.5 flex flex-col justify-between">
            <span className="font-mono text-[8.5px] uppercase tracking-wider text-[#64748B]">
              5 Clinical Severity Classes (Click to inspect)
            </span>
            <div className="space-y-1.5 mt-1.5">
              {RETINOPATHY_STAGES.map((stage, idx) => {
                const active = selectedStageIdx === idx;
                return (
                  <button
                    key={stage.grade}
                    type="button"
                    onClick={() => setSelectedStageIdx(idx)}
                    className={`w-full text-left rounded-md px-2 py-1 transition-colors ${
                      active ? "bg-white/[0.08]" : "hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[9px] mb-0.5">
                      <span className={active ? "text-[#F5F3EE] font-bold" : "text-[#94A3B8]"}>
                        {stage.name}
                      </span>
                      <span className="tabular-nums text-[#CBD5E1]">{stage.prob}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${Math.max(3, stage.pct)}%`,
                          backgroundColor: stage.color,
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EcommerceChatbotLiveScreen({ expanded = false }) {
  const [selectedPrompt, setSelectedPrompt] = useState(0);
  const exchanges = [
    {
      q: "What are your best-selling teas?",
      a: "Our classic black tea is a customer favorite, and the house blend coffee is a top choice for coffee enthusiasts.",
      intent: "product_recommendation · 0.95",
    },
    {
      q: "How should I brew the perfect cup of tea?",
      a: "Start with freshly boiled water and steep for the recommended time listed on each tea variety's label.",
      intent: "brewing_guidance · 0.92",
    },
    {
      q: "Do you take credit cards?",
      a: "Yes — we accept VISA, Mastercard, and PayPal at checkout.",
      intent: "payment_faq · 0.98",
    },
  ];

  return (
    <div
      className={`absolute inset-0 w-full h-full bg-[#F8F7F4] text-[#111827] flex flex-col overflow-hidden select-none ${
        expanded ? "text-sm" : "text-[10px] sm:text-xs"
      }`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-stone-200 bg-white px-3 sm:px-4 py-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <ShoppingBag size={13} className="text-[#0D7A73] shrink-0" />
          <span className="font-heading font-bold text-stone-900 truncate text-[11px] sm:text-xs">
            E-Commerce Storefront · NLP Support Assistant
          </span>
        </div>
        <span className="rounded-md bg-stone-900 px-2 py-0.5 font-mono text-[8.5px] sm:text-[9px] font-semibold text-[#00E5D4] shrink-0">
          PyTorch + NLTK Model
        </span>
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-12 overflow-hidden">
        <div className="hidden sm:flex col-span-5 flex-col justify-between border-r border-stone-200 bg-[#F3F1EC] p-3">
          <div className="space-y-2">
            <span className="font-mono text-[8.5px] uppercase tracking-wider text-stone-500 font-semibold">
              Catalog Context
            </span>
            <div className="rounded-xl border border-stone-200 bg-white p-2.5 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-[11px] text-stone-900">
                  Classic Black Tea
                </span>
                <span className="font-mono text-[9px] text-[#0D7A73] font-bold">Best Seller</span>
              </div>
              <p className="text-[9.5px] text-stone-600 leading-snug">
                Single-origin loose leaf · Brew 3–4 mins at 95°C
              </p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-2.5 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-[11px] text-stone-900">
                  House Blend Coffee
                </span>
                <span className="font-mono text-[9px] text-stone-600">Top Rated</span>
              </div>
              <p className="text-[9.5px] text-stone-600 leading-snug">
                Medium roast whole bean · VISA / Mastercard / PayPal
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-stone-200 bg-white px-2.5 py-2 font-mono text-[8.5px] text-stone-600">
            Click a query on the right to inspect intent classification.
          </div>
        </div>

        <div className="col-span-12 sm:col-span-7 flex flex-col justify-between bg-white p-3 overflow-y-auto">
          <div className="space-y-2">
            {exchanges.map((ex, idx) => {
              const isSelected = selectedPrompt === idx;
              return (
                <div
                  key={ex.q}
                  onClick={() => setSelectedPrompt(idx)}
                  className={`cursor-pointer rounded-xl border p-2 transition-colors ${
                    isSelected
                      ? "border-[#0D7A73]/40 bg-teal-50/40"
                      : "border-stone-200/80 bg-stone-50/60 hover:bg-stone-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[10px] sm:text-[11px] text-stone-900">
                      Customer: {ex.q}
                    </span>
                  </div>
                  <p className="mt-1 text-[9.5px] sm:text-[10.5px] text-stone-700 leading-snug">
                    <strong className="text-[#0D7A73]">Agent:</strong> {ex.a}
                  </p>
                  {isSelected && (
                    <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[8px] text-[#0D7A73]">
                      <MessageSquare size={9} />
                      <span>Matched Intent: {ex.intent}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-stone-300 bg-stone-50 px-2.5 py-1.5">
            <span className="text-[9.5px] text-stone-400">Type a customer support message...</span>
            <span className="size-5 rounded-md bg-[#0F1419] text-[#00E5D4] flex items-center justify-center">
              <Send size={9} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectLiveScreen({
  projectId,
  expanded = false,
}: {
  projectId: string;
  expanded?: boolean;
}) {
  if (projectId === "pdf-rag") return <VoiceRagLiveScreen expanded={expanded} />;
  if (projectId === "retinopathy") return <RetinopathyLiveScreen expanded={expanded} />;
  return <EcommerceChatbotLiveScreen expanded={expanded} />;
}
