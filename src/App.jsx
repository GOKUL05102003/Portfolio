import { useState, useEffect, useCallback, useRef } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { EducationCertificates } from "./components/EducationCertificates";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ChatDrawer } from "./components/ChatDrawer";
import { PortfolioLoader } from "./components/PortfolioLoader";
import { CommandPalette } from "./components/CommandPalette";
import { PrecisionCursor } from "./components/PrecisionCursor";
import { ALL_SKILLS } from "./data/portfolioData";

function preloadImage(src) {
  return new Promise((resolve) => {
    if (!src) {
      resolve();
      return;
    }
    const img = new Image();
    const finish = () => {
      if (typeof img.decode === "function") {
        img.decode().catch(() => {}).finally(resolve);
      } else {
        resolve();
      }
    };
    img.onload = finish;
    img.onerror = resolve;
    img.src = src;
    if (img.complete) finish();
  });
}

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [pendingChatPrompt, setPendingChatPrompt] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [requestedProjectIndex, setRequestedProjectIndex] = useState(null);
  const [isDarkBottom, setIsDarkBottom] = useState(true);
  const [isAboutSection, setIsAboutSection] = useState(true);

  const [loadProgress, setLoadProgress] = useState(18);
  const [loadStatus, setLoadStatus] = useState("Initializing Neural Runtime");
  const [allAssetsLoaded, setAllAssetsLoaded] = useState(false);
  const [portfolioReady, setPortfolioReady] = useState(false);
  const [loaderDismissed, setLoaderDismissed] = useState(false);

  const pageLoadedRef = useRef(false);
  const fontsLoadedRef = useRef(false);
  const orbReadyRef = useRef(false);
  const assetsLoadedRef = useRef(false);
  const recomputeRef = useRef(null);

  const openChatFromEvent = useCallback((_event, promptText = null) => {
    if (promptText) {
      setPendingChatPrompt(promptText);
    }
    setChatOpen(true);
  }, []);

  const clearPendingChatPrompt = useCallback(() => {
    setPendingChatPrompt(null);
  }, []);

  const clearRequestedProjectIndex = useCallback(() => {
    setRequestedProjectIndex(null);
  }, []);

  const handleOrbReady = useCallback(() => {
    if (orbReadyRef.current) return;
    orbReadyRef.current = true;
    recomputeRef.current?.();
  }, []);

  const handleLoaderReachedHundred = useCallback(() => {
    setPortfolioReady(true);
  }, []);

  const handleLoaderFinished = useCallback(() => {
    setLoaderDismissed(true);
  }, []);

  // Global Cmd/Ctrl + K Command Palette shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setChatOpen(false);
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Lock scroll cleanly while full-page boot loader is active
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }

    if (loaderDismissed) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevHtmlHeight = html.style.height;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyHeight = body.style.height;
    const prevBodyTouchAction = body.style.touchAction;

    html.style.overflow = "hidden";
    html.style.height = "100%";
    body.style.overflow = "hidden";
    body.style.height = "100%";
    body.style.touchAction = "none";

    window.scrollTo(0, 0);

    return () => {
      html.style.overflow = prevHtmlOverflow;
      html.style.height = prevHtmlHeight;
      body.style.overflow = prevBodyOverflow;
      body.style.height = prevBodyHeight;
      body.style.touchAction = prevBodyTouchAction;
    };
  }, [loaderDismissed]);

  // Wait genuinely for FULL site load (window load + fonts + ALL skill assets + Hero 3D Core)
  // PortfolioLoader smoothly enforces >= 1.5s default animation AND 100% completion before opening.
  useEffect(() => {
    let cancelled = false;

    const recomputeProgress = () => {
      if (cancelled) return;
      let pct = 18;
      if (pageLoadedRef.current) pct += 24;
      if (fontsLoadedRef.current) pct += 20;
      if (assetsLoadedRef.current) pct += 18;
      if (orbReadyRef.current) pct += 20;

      if (pct >= 100) {
        setLoadProgress(100);
        setLoadStatus("System Ready");
        setAllAssetsLoaded(true);
      } else {
        setLoadProgress((prev) => Math.max(prev, Math.min(95, pct)));
        if (!pageLoadedRef.current) {
          setLoadStatus("Loading Page & Styles");
        } else if (!fontsLoadedRef.current) {
          setLoadStatus("Loading Typography");
        } else if (!assetsLoadedRef.current) {
          setLoadStatus("Loading Visual Assets");
        } else {
          setLoadStatus("Calibrating Neural Core");
        }
      }
    };

    recomputeRef.current = recomputeProgress;

    // Failsafe cap only if third-party font/icon CDNs fail to resolve offline
    const failSafeTimer = window.setTimeout(() => {
      if (cancelled) return;
      pageLoadedRef.current = true;
      fontsLoadedRef.current = true;
      assetsLoadedRef.current = true;
      orbReadyRef.current = true;
      recomputeProgress();
    }, 3500);

    async function runFullLoadChecks() {
      if (document.readyState === "complete") {
        pageLoadedRef.current = true;
        recomputeProgress();
      } else {
        await Promise.race([
          new Promise((resolve) => window.addEventListener("load", resolve, { once: true })),
          new Promise((r) => window.setTimeout(r, 2500)),
        ]);
        pageLoadedRef.current = true;
        recomputeProgress();
      }

      if (document.fonts?.ready) {
        await Promise.race([
          document.fonts.ready.catch(() => {}),
          new Promise((r) => window.setTimeout(r, 2000)),
        ]);
      }
      fontsLoadedRef.current = true;
      recomputeProgress();

      await Promise.race([
        Promise.allSettled(
          ALL_SKILLS.map((skill) =>
            skill.iconUrl ? preloadImage(skill.iconUrl) : Promise.resolve(),
          ),
        ),
        new Promise((r) => window.setTimeout(r, 2500)),
      ]);
      assetsLoadedRef.current = true;
      recomputeProgress();
    }

    runFullLoadChecks();

    return () => {
      cancelled = true;
      recomputeRef.current = null;
      window.clearTimeout(failSafeTimer);
    };
  }, []);

  useEffect(() => {
    if (!portfolioReady) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const raf = requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize"));
    });
    return () => cancelAnimationFrame(raf);
  }, [portfolioReady]);

  useEffect(() => {
    if (!loaderDismissed) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const raf = requestAnimationFrame(() => {
      window.dispatchEvent(new Event("scroll"));
      window.dispatchEvent(new Event("resize"));
    });
    return () => cancelAnimationFrame(raf);
  }, [loaderDismissed]);

  // Monitor exact section directly behind bottom-right chatbot trigger
  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const btn = document.querySelector("[data-floating-chat]");
      const rect = btn?.getBoundingClientRect();
      const triggerY =
        rect && rect.height > 0 ? rect.top + rect.height * 0.68 : window.innerHeight - 38;

      const sectionEls = Array.from(
        document.querySelectorAll("#main-content > section"),
      ).reverse();
      const currentAtBtn = sectionEls.find(
        (section) => section.getBoundingClientRect().top <= triggerY,
      );
      const idAtBtn = currentAtBtn?.id ?? "about";

      const isDark =
        idAtBtn === "about" ||
        idAtBtn === "experience" ||
        idAtBtn === "education-certificates" ||
        idAtBtn === "contact";
      setIsDarkBottom(isDark);

      const heroEl = document.getElementById("about");
      const inAbout = heroEl
        ? heroEl.getBoundingClientRect().bottom > window.innerHeight * 0.55
        : window.scrollY <= 80;
      setIsAboutSection(inAbout);
    };

    const scheduleUpdate = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    const observer = new ResizeObserver(scheduleUpdate);
    document.querySelectorAll("#main-content > section").forEach((s) => observer.observe(s));

    update();
    window.addEventListener("scroll", update, { passive: true, capture: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("pageshow", scheduleUpdate);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update, { capture: true });
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("pageshow", scheduleUpdate);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#07090D] text-[var(--text-primary)] font-sans antialiased relative selection:bg-[#00E5D4]/25 selection:text-[#00E5D4]">
      <PrecisionCursor />

      {!loaderDismissed && (
        <PortfolioLoader
          exiting={portfolioReady}
          targetProgress={loadProgress}
          allAssetsLoaded={allAssetsLoaded}
          statusLabel={loadStatus}
          onReachHundred={handleLoaderReachedHundred}
          onFinished={handleLoaderFinished}
        />
      )}

      <Navbar
        revealed={portfolioReady}
        onOpenCommandPalette={() => setCmdOpen(true)}
      />

      <div
        aria-hidden={!portfolioReady}
        className={`transition-opacity duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          portfolioReady
            ? "opacity-100"
            : "opacity-0 pointer-events-none select-none"
        }`}
      >
        <main id="main-content" className="relative z-10">
          <Hero
            onOpenChat={(e) => openChatFromEvent(e)}
            chatOpen={chatOpen || cmdOpen}
            onOrbReady={handleOrbReady}
            revealed={portfolioReady}
          />

          <Experience onAskAi={openChatFromEvent} />

          <Projects
            onAskAi={openChatFromEvent}
            requestedIndex={requestedProjectIndex}
            onClearRequestedIndex={clearRequestedProjectIndex}
          />

          <Skills />

          <EducationCertificates />

          <Contact onAskAi={openChatFromEvent} />
        </main>

        <Footer />
      </div>

      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onOpenChat={openChatFromEvent}
        onSelectProject={(idx) => setRequestedProjectIndex(idx)}
      />

      <ChatDrawer
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        onOpen={(e) => openChatFromEvent(e)}
        isDark={isDarkBottom}
        isAboutSection={isAboutSection}
        pendingPrompt={pendingChatPrompt}
        onClearPendingPrompt={clearPendingChatPrompt}
      />
    </div>
  );
}
