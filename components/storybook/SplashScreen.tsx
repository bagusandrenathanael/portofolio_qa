"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { BookOpen, CheckSquare, Play, Sparkles, X } from "lucide-react";

const SPLASH_ART_SRC = "/assets/splash/qa-journey-manga.jpg";
const SPLASH_DURATION_MS = 6000;
const SHATTER_CLEANUP_MS = 960;
const BOOK_REVEAL_CLEANUP_MS = 820;
const REDUCED_EXIT_MS = 260;

const QA_PILLARS = [
  "Test Case",
  "Automation",
  "API Testing",
  "Performance Testing",
  "Bug Report",
] as const;

type ExitMode = "idle" | "shatter" | "book-reveal" | "reduced-fade" | "done";

interface ShatterShard {
  id: number;
  clipPath: string;
  tx: string;
  ty: string;
  tz: string;
  rx: string;
  ry: string;
  rz: string;
  delay: string;
  dur: string;
  hasMangaTexture: boolean;
  isCyanAccented: boolean;
}

interface InkParticle {
  id: number;
  left: string;
  top: string;
  size: number;
  px: string;
  py: string;
  pr: string;
  delay: string;
}

// 5x5 organic fractured manga mesh -> 16 interlocking irregular quadrilateral paper shards (0..100% seamless)
const MESH_X = [
  [0, 26, 51, 77, 100],
  [0, 22, 48, 74, 100],
  [0, 28, 53, 79, 100],
  [0, 24, 49, 75, 100],
  [0, 27, 52, 76, 100],
];

const MESH_Y = [
  [0, 0, 0, 0, 0],
  [24, 21, 27, 22, 25],
  [49, 53, 47, 52, 48],
  [75, 72, 78, 74, 77],
  [100, 100, 100, 100, 100],
];

function buildShatterShards(originX: number, originY: number): ShatterShard[] {
  const shards: ShatterShard[] = [];
  let id = 0;

  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const p1x = MESH_X[r][c];
      const p1y = MESH_Y[r][c];
      const p2x = MESH_X[r][c + 1];
      const p2y = MESH_Y[r][c + 1];
      const p3x = MESH_X[r + 1][c + 1];
      const p3y = MESH_Y[r + 1][c + 1];
      const p4x = MESH_X[r + 1][c];
      const p4y = MESH_Y[r + 1][c];

      const cx = (p1x + p2x + p3x + p4x) / 4;
      const cy = (p1y + p2y + p3y + p4y) / 4;

      const dx = cx - originX;
      const dy = cy - originY;
      const dist = Math.hypot(dx, dy) || 12;
      const nx = dx / dist;
      const ny = dy / dist;

      // Deterministic pseudo-random variance per shard so every shard moves distinctly
      const seed = (r * 7 + c * 13 + 5) % 11;
      const speed = 34 + (seed % 5) * 9;
      const txVal = Math.round(nx * speed + (seed - 5) * 2.2);
      const tyVal = Math.round(ny * speed + 14 + (r - 1.5) * 6);
      const tzVal = Math.round(90 + (seed % 4) * 55);
      const rxVal = Math.round((ny >= 0 ? 1 : -1) * (18 + seed * 3.5));
      const ryVal = Math.round((nx >= 0 ? -1 : 1) * (20 + seed * 4));
      const rzVal = Math.round((seed % 2 === 0 ? 1 : -1) * (14 + seed * 3.2));
      const delayMs = Math.min(90, Math.round(dist * 0.85));
      const durMs = 760 + (seed % 4) * 55;

      const isInner = (r === 1 || r === 2) && (c === 1 || c === 2);
      const hasMangaTexture = isInner || (r + c) % 2 === 0;
      const isCyanAccented = (r * 4 + c) % 3 === 1;

      shards.push({
        id: id++,
        clipPath: `polygon(${p1x}% ${p1y}%, ${p2x}% ${p2y}%, ${p3x}% ${p3y}%, ${p4x}% ${p4y}%)`,
        tx: `${txVal}vw`,
        ty: `${tyVal}vh`,
        tz: `${tzVal}px`,
        rx: `${rxVal}deg`,
        ry: `${ryVal}deg`,
        rz: `${rzVal}deg`,
        delay: `${delayMs}ms`,
        dur: `${durMs}ms`,
        hasMangaTexture,
        isCyanAccented,
      });
    }
  }

  return shards;
}

function buildInkParticles(originX: number, originY: number): InkParticle[] {
  const count = 14;
  return Array.from({ length: count }, (_, idx) => {
    const angle = (idx / count) * Math.PI * 2 + (idx % 3) * 0.14;
    const radius = 140 + (idx % 4) * 65;
    return {
      id: idx,
      left: `${Math.max(8, Math.min(92, originX + Math.cos(angle) * 6))}%`,
      top: `${Math.max(8, Math.min(92, originY + Math.sin(angle) * 6))}%`,
      size: 6 + (idx % 3) * 4,
      px: `${Math.round(Math.cos(angle) * radius)}px`,
      py: `${Math.round(Math.sin(angle) * radius)}px`,
      pr: `${Math.round((idx % 2 === 0 ? 1 : -1) * (95 + idx * 14))}deg`,
      delay: `${(idx % 4) * 25}ms`,
    };
  });
}

export default function SplashScreen() {
  // Timeline stages: 0 (0.0-0.8s), 1 (0.8-2.0s), 2 (2.0-3.5s), 3 (3.5-4.5s), 4 (4.5-6.0s)
  const [stage, setStage] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [exitMode, setExitMode] = useState<ExitMode>("idle");
  const [shatterOrigin, setShatterOrigin] = useState({ x: 50, y: 50 });
  const [durationElapsed, setDurationElapsed] = useState(false);
  const [pageReady, setPageReady] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const hasExitedRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const reducedMotion = useSyncExternalStore(
    (onStoreChange) => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      media.addEventListener("change", onStoreChange);
      return () => media.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  // Track visit in sessionStorage (never persisted in localStorage; always replays on refresh)
  useEffect(() => {
    try {
      const navEntry = performance.getEntriesByType("navigation")[0] as
        | PerformanceNavigationTiming
        | undefined;
      window.sessionStorage.setItem(
        "qa-journey-splash-session",
        JSON.stringify({
          shownAt: Date.now(),
          navigationType: navEntry?.type ?? "navigate",
        }),
      );
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  // Ensure portfolio assets are genuinely ready before auto-completing (no fake loading screen)
  useEffect(() => {
    if (document.readyState === "complete") {
      const frame = window.requestAnimationFrame(() => setPageReady(true));
      return () => window.cancelAnimationFrame(frame);
    }
    const handleLoad = () => setPageReady(true);
    window.addEventListener("load", handleLoad, { once: true });
    return () => window.removeEventListener("load", handleLoad);
  }, []);

  // Lock background scroll cleanly while splash is mounted
  useEffect(() => {
    if (exitMode === "done") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [exitMode]);

  // 0.0s -> 6.0s staged manga opening timeline
  useEffect(() => {
    if (reducedMotion) {
      schedule(() => setStage(4), 120);
      schedule(() => setDurationElapsed(true), SPLASH_DURATION_MS);
      return clearAllTimers;
    }

    schedule(() => setStage(1), 800);
    schedule(() => setStage(2), 2000);
    schedule(() => setStage(3), 3500);
    schedule(() => setStage(4), 4500);
    schedule(() => setDurationElapsed(true), SPLASH_DURATION_MS);

    return clearAllTimers;
  }, [reducedMotion, schedule, clearAllTimers]);

  const handleOpenPortfolio = useCallback(() => {
    if (hasExitedRef.current) return;
    hasExitedRef.current = true;
    clearAllTimers();

    if (reducedMotion) {
      setExitMode("reduced-fade");
      schedule(() => setExitMode("done"), REDUCED_EXIT_MS);
      return;
    }

    setExitMode("book-reveal");
    schedule(() => setExitMode("done"), BOOK_REVEAL_CLEANUP_MS);
  }, [reducedMotion, clearAllTimers, schedule]);

  const handleSkipIntro = useCallback(
    (event?: React.MouseEvent<HTMLButtonElement>) => {
      if (hasExitedRef.current) return;
      hasExitedRef.current = true;
      clearAllTimers();

      if (reducedMotion) {
        setExitMode("reduced-fade");
        schedule(() => setExitMode("done"), REDUCED_EXIT_MS);
        return;
      }

      if (event && typeof window !== "undefined" && window.innerWidth > 0 && window.innerHeight > 0) {
        const ox = Math.max(10, Math.min(90, (event.clientX / window.innerWidth) * 100));
        const oy = Math.max(10, Math.min(90, (event.clientY / window.innerHeight) * 100));
        setShatterOrigin({ x: ox, y: oy });
      } else {
        setShatterOrigin({ x: 50, y: 50 });
      }

      setExitMode("shatter");
      schedule(() => setExitMode("done"), SHATTER_CLEANUP_MS);
    },
    [reducedMotion, clearAllTimers, schedule],
  );

  // Auto-enter portfolio smoothly once 6.0s has elapsed AND page is ready
  useEffect(() => {
    if (durationElapsed && pageReady && !hasExitedRef.current) {
      const frame = window.requestAnimationFrame(() => handleOpenPortfolio());
      return () => window.cancelAnimationFrame(frame);
    }
  }, [durationElapsed, pageReady, handleOpenPortfolio]);

  // Allow Escape key to trigger Paper Shatter Skip Intro anytime
  useEffect(() => {
    if (exitMode !== "idle") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleSkipIntro();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [exitMode, handleSkipIntro]);

  // Subtle pointer parallax on desktop during idle stage
  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (reducedMotion || exitMode !== "idle" || event.pointerType === "touch") return;
      const rect = event.currentTarget.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      setParallax({
        x: Math.round(nx * -12),
        y: Math.round(ny * -8),
      });
    },
    [reducedMotion, exitMode],
  );

  const shards = useMemo(
    () => buildShatterShards(shatterOrigin.x, shatterOrigin.y),
    [shatterOrigin],
  );

  const inkParticles = useMemo(
    () => buildInkParticles(shatterOrigin.x, shatterOrigin.y),
    [shatterOrigin],
  );

  // Remove splash completely from DOM once transition finishes
  if (exitMode === "done") return null;

  // =========================================================================
  // SHATTER TRANSITION LAYER (16 3D Polygon Paper Shards + Cyan Ink Particles)
  // Underlying live portfolio is immediately visible behind the flying shards!
  // =========================================================================
  if (exitMode === "shatter") {
    return (
      <div
        role="presentation"
        aria-hidden="true"
        data-testid="splash-shatter-layer"
        className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
        style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
      >
        {shards.map((shard) => (
          <div
            key={shard.id}
            data-testid={`splash-shard-${shard.id}`}
            className="splash-shard-animate absolute inset-0"
            style={
              {
                clipPath: shard.clipPath,
                "--tx": shard.tx,
                "--ty": shard.ty,
                "--tz": shard.tz,
                "--rx": shard.rx,
                "--ry": shard.ry,
                "--rz": shard.rz,
                "--delay": shard.delay,
                "--dur": shard.dur,
                filter: "drop-shadow(0 12px 18px rgba(17, 17, 17, 0.24))",
              } as React.CSSProperties
            }
          >
            <div
              className={`relative h-full w-full ${
                shard.hasMangaTexture ? "manga-halftone-bg" : "bg-[#FFFFFF]"
              }`}
            >
              {/* Actual frozen manga art slice on central/textured paper fragments */}
              {shard.hasMangaTexture && (
                <div
                  className="absolute inset-0 bg-contain bg-center bg-no-repeat opacity-95"
                  style={{
                    backgroundImage: `url(${SPLASH_ART_SRC})`,
                  }}
                />
              )}
              {/* Crisp white manga paper sheen & black ink fracture border */}
              <div
                className="absolute inset-0 border-2 border-[#171717]/80"
                style={{
                  boxShadow: shard.isCyanAccented
                    ? "inset 0 0 0 3px rgba(0, 255, 255, 0.8)"
                    : "inset 0 0 0 2px rgba(255, 255, 255, 0.9)",
                }}
              />
            </div>
          </div>
        ))}

        {/* Lightweight Cyan Ink Particles along fracture seams */}
        {inkParticles.map((particle) => (
          <span
            key={particle.id}
            className="splash-particle-animate absolute rounded-xs bg-[#00FFFF] ring-1 ring-[#171717]/40"
            style={
              {
                left: particle.left,
                top: particle.top,
                width: `${particle.size}px`,
                height: `${Math.max(4, Math.round(particle.size * 0.6))}px`,
                "--px": particle.px,
                "--py": particle.py,
                "--pr": particle.pr,
                "--delay": particle.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    );
  }

  // =========================================================================
  // MAIN ANIMATED MANGA SPLASH STAGE (IDLE / BOOK-REVEAL / REDUCED-FADE)
  // =========================================================================
  const isExiting = exitMode !== "idle";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="THE QA JOURNEY — Manga Portfolio Opening"
      data-testid="manga-splash-screen"
      onPointerMove={handlePointerMove}
      className={`fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col overflow-hidden bg-[#FFFFFF] text-[#171717] select-none ${
        exitMode === "book-reveal"
          ? "splash-book-reveal pointer-events-none"
          : exitMode === "reduced-fade"
            ? "pointer-events-none opacity-0 transition-opacity duration-200"
            : ""
      }`}
    >
      {/* 0.0-0.8s Layer: Halftone Screentone Backdrop + Animated SVG Manga Ink Borders */}
      <div
        aria-hidden="true"
        className="manga-halftone-bg splash-halftone-enter pointer-events-none absolute inset-0"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Outer bold black manga ink page frame */}
        <rect
          x="14"
          y="14"
          width="1412"
          height="872"
          fill="none"
          stroke="#171717"
          strokeWidth="4"
          className="splash-ink-stroke"
        />
        {/* Dynamic diagonal manga ink gutters */}
        <line
          x1="0"
          y1="190"
          x2="420"
          y2="14"
          stroke="#171717"
          strokeWidth="3"
          className="splash-ink-stroke"
          style={{ animationDelay: "120ms" }}
        />
        <line
          x1="1060"
          y1="886"
          x2="1440"
          y2="690"
          stroke="#171717"
          strokeWidth="3"
          className="splash-ink-stroke"
          style={{ animationDelay: "200ms" }}
        />
        {/* Signature Neon Cyan (#00FFFF) manga speed slashes */}
        <line
          x1="46"
          y1="840"
          x2="260"
          y2="680"
          stroke="#00FFFF"
          strokeWidth="6"
          strokeLinecap="square"
          className="splash-ink-stroke"
          style={{ animationDelay: "260ms" }}
        />
        <line
          x1="1200"
          y1="210"
          x2="1406"
          y2="76"
          stroke="#00FFFF"
          strokeWidth="6"
          strokeLinecap="square"
          className="splash-ink-stroke"
          style={{ animationDelay: "320ms" }}
        />
      </svg>

      {/* Top Manga Bar: Always-available instant SKIP INTRO (0.0s+) */}
      <div className="relative z-20 flex shrink-0 items-center justify-between gap-2 px-4 pt-3 sm:px-7 sm:pt-4">
        <div className="flex items-center gap-2">
          <span className="font-manga inline-block border-2 border-[#171717] bg-[#FFFFFF] px-2.5 py-0.5 text-sm tracking-[0.08em] text-[#171717] shadow-[3px_3px_0_#00FFFF] sm:text-base">
            THE QA JOURNEY
          </span>
          <span className="hidden font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#525252] sm:inline">
            Manga Portfolio Opening
          </span>
        </div>

        <button
          type="button"
          data-testid="splash-skip-top-btn"
          disabled={isExiting}
          onClick={handleSkipIntro}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border-2 border-[#171717] bg-[#FFFFFF] px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#171717] shadow-[2px_2px_0_#171717] transition-all hover:-translate-y-0.5 hover:bg-[#00FFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] disabled:opacity-50"
        >
          <span>Skip Intro</span>
          <X className="h-3.5 w-3.5" strokeWidth={2.4} />
        </button>
      </div>

      {/* =====================================================================
          DESKTOP & TABLET COMPOSITION (sm+): Full Reference Manga Spread
          ===================================================================== */}
      <div className="relative z-10 hidden min-h-0 flex-1 items-center justify-center gap-5 px-6 py-2 sm:flex">
        {/* Wide Desktop Left Editorial Manga Strip (xl+) */}
        <aside
          aria-hidden="true"
          className={`hidden w-48 shrink-0 flex-col justify-between self-stretch py-4 transition-all duration-700 xl:flex ${
            stage >= 1 ? "translate-x-0 opacity-100" : "-translate-x-5 opacity-0"
          }`}
        >
          <div className="border-2 border-[#171717] bg-[#FFFFFF] p-3 shadow-[4px_4px_0_#171717]">
            <p className="font-chapter text-[10px] uppercase text-[#525252]">Chapter 00</p>
            <p className="font-manga mt-1 text-xl leading-none text-[#171717]">
              THE QA JOURNEY
            </p>
            <span className="mt-2 block h-1.5 w-16 bg-[#00FFFF]" />
            <p className="mt-2 font-sans text-[11px] font-medium leading-relaxed text-[#525252]">
              A story about ensuring quality in every release.
            </p>
          </div>

          <div
            className={`border-2 border-[#171717] bg-[#FFFFFF] p-3 shadow-[4px_4px_0_#00FFFF] transition-all duration-500 ${
              stage >= 3 ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.12em] text-[#525252]">
              Protagonist
            </p>
            <p className="font-manga mt-1 text-lg leading-tight text-[#171717]">
              BAGUS ANDRE NATHANAEL
            </p>
            <p className="mt-1 font-sans text-[11px] font-bold text-[#171717]">
              Software Quality Assurance Engineer
            </p>
            <p className="mt-1.5 border-t border-[#EEEEEE] pt-1.5 font-serif text-[11px] italic text-[#525252]">
              “Ensuring Quality, One Test at a Time.”
            </p>
          </div>
        </aside>

        {/* Centerpiece Framed Reference Manga Artwork with Sequential Panel Shutter Reveals */}
        <div
          className="relative h-full max-h-[670px] w-auto max-w-full overflow-hidden border-[3px] border-[#171717] bg-[#FFFFFF] shadow-[8px_8px_0_#171717,12px_12px_0_#00FFFF]"
          style={{
            aspectRatio: "935 / 882",
            transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
            transition: "transform 220ms ease-out",
          }}
        >
          {/* Reference Manga Artwork (0%..86.2% cropped cleanly above static painted bottom buttons) */}
          <img
            src={SPLASH_ART_SRC}
            alt="THE QA JOURNEY — Bagus Andre Nathanael Software Quality Assurance Engineer Manga Opening"
            className={`h-full w-full object-cover object-top transition-all duration-700 ease-out ${
              stage >= 1 ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
            }`}
          />

          {/* Sequential Manga Shutter Masks (Retract panel-by-panel across 0.8s -> 4.5s) */}
          {/* Top-Right Close-up Eyes Shutter (opens at 0.8s) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute right-0 top-0 h-[23%] w-[58%] border-b-2 border-l-2 border-[#171717] bg-[#FFFFFF] transition-transform duration-700 ease-out ${
              stage >= 1 ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
            }`}
          />

          {/* Right QA Panels Shutter (Test Case, Automation, API, Performance, Bug Report — opens at 2.0s) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute right-0 top-[23%] h-[62%] w-[39%] border-l-2 border-[#171717] bg-[#FFFFFF] transition-all duration-700 ease-out ${
              stage >= 2 ? "translate-x-full opacity-0" : "translate-x-0 opacity-95"
            }`}
          >
            <div className="manga-halftone-bg flex h-full w-full flex-col items-center justify-center p-3 text-center">
              <span className="font-manga text-lg text-[#171717]">QA PANELS</span>
              <span className="mt-1 h-1 w-10 bg-[#00FFFF]" />
            </div>
          </div>

          {/* Left Identity Speech Bubble Shutter (Bagus Andre Nathanael — opens at 3.5s) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 top-[21%] h-[58%] w-[30%] border-r-2 border-[#171717] bg-[#FFFFFF] transition-all duration-700 ease-out ${
              stage >= 3 ? "-translate-x-full opacity-0" : "translate-x-0 opacity-95"
            }`}
          >
            <div className="manga-halftone-bg flex h-full w-full items-center justify-center p-2">
              <span className="font-manga -rotate-6 text-sm text-[#171717]">WHO?</span>
            </div>
          </div>

          {/* Bottom Tagline Shutter (opens at 3.5s) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-[12%] border-t-2 border-[#171717] bg-[#FFFFFF] transition-all duration-500 ease-out ${
              stage >= 3 ? "translate-y-full opacity-0" : "translate-y-0 opacity-95"
            }`}
          />
        </div>

        {/* Wide Desktop Right QA Checklist Telemetry Panel (xl+, lights up at 2.0s-3.5s) */}
        <aside
          aria-hidden="true"
          className={`hidden w-52 shrink-0 flex-col justify-center gap-3 self-stretch py-4 transition-all duration-700 xl:flex ${
            stage >= 2 ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
          }`}
        >
          <div className="border-2 border-[#171717] bg-[#FFFFFF] p-3.5 shadow-[4px_4px_0_#171717]">
            <div className="flex items-center justify-between border-b-2 border-[#171717] pb-2">
              <span className="font-manga text-base tracking-[0.06em] text-[#171717]">
                QA SUITE
              </span>
              <Sparkles className="h-4 w-4 text-[#171717]" />
            </div>
            <ul className="mt-2.5 space-y-2">
              {QA_PILLARS.map((pillar, idx) => (
                <li
                  key={pillar}
                  className="flex items-center gap-2 font-sans text-xs font-bold text-[#171717] transition-all duration-500"
                  style={{
                    transitionDelay: `${idx * 110}ms`,
                    opacity: stage >= 2 ? 1 : 0,
                    transform: stage >= 2 ? "translateX(0)" : "translateX(10px)",
                  }}
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center border border-[#171717] bg-[#00FFFF] text-[#171717]">
                    <CheckSquare className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-2 border-[#171717] bg-[#00FFFF] px-3 py-2 text-center shadow-[4px_4px_0_#171717]">
            <p className="font-manga text-base tracking-[0.08em] text-[#171717]">
              BUG HUNTING! · DELIVER QUALITY!
            </p>
          </div>
        </aside>
      </div>

      {/* =====================================================================
          MOBILE VERTICAL MANGA LAYOUT (< sm): Face Never Cropped + Crisp Copy
          ===================================================================== */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col gap-2.5 px-4 py-2 sm:hidden">
        {/* Upper Character Manga Panel (object-[48%_22%] keeps face, eyes, hair & navy scarf centered) */}
        <div
          className={`relative min-h-[220px] flex-1 overflow-hidden border-[3px] border-[#171717] bg-[#FFFFFF] shadow-[5px_5px_0_#171717,8px_8px_0_#00FFFF] transition-all duration-700 ${
            stage >= 1 ? "scale-100 opacity-100" : "scale-95 opacity-0"
          }`}
        >
          <img
            src={SPLASH_ART_SRC}
            alt="THE QA JOURNEY — Bagus Andre Nathanael"
            className="h-full w-full object-cover object-[48%_22%]"
          />

          {/* Compact QA Pills Overlay (appears at 2.0-3.5s) */}
          <div
            className={`absolute inset-x-2 bottom-2 flex flex-wrap justify-center gap-1 transition-all duration-500 ${
              stage >= 2 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
          >
            {QA_PILLARS.map((pillar) => (
              <span
                key={pillar}
                className="border border-[#171717] bg-[#FFFFFF]/95 px-2 py-0.5 font-sans text-[10px] font-bold text-[#171717] shadow-[2px_2px_0_#00FFFF]"
              >
                ✓ {pillar}
              </span>
            ))}
          </div>
        </div>

        {/* Crisp Vector Manga Identity Card (appears at 3.5-4.5s) */}
        <div
          className={`shrink-0 border-[2.5px] border-[#171717] bg-[#FFFFFF] px-3.5 py-2.5 text-center shadow-[4px_4px_0_#171717] transition-all duration-500 ${
            stage >= 3 ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <h1 className="font-manga text-2xl leading-none tracking-[0.06em] text-[#171717]">
            BAGUS ANDRE{" "}
            <span className="inline-block bg-[#00FFFF] px-1.5 py-0.5 text-[#171717]">
              NATHANAEL
            </span>
          </h1>
          <p className="mt-1 font-sans text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#171717]">
            SOFTWARE QUALITY ASSURANCE ENGINEER
          </p>
          <p className="mt-1 font-serif text-xs italic text-[#525252]">
            “Ensuring Quality, One Test at a Time.”
          </p>
        </div>
      </div>

      {/* =====================================================================
          BOTTOM INTERACTIVE MANGA CTA DOCK (4.5s-6.0s Reveal + 6s Progress Bar)
          ===================================================================== */}
      <div className="relative z-20 shrink-0 px-4 pb-3 pt-1.5 sm:px-7 sm:pb-4">
        <div
          className={`mx-auto flex max-w-xl flex-col items-center justify-center gap-2 transition-all duration-500 sm:flex-row sm:gap-3.5 ${
            stage >= 4
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-3 opacity-0"
          }`}
        >
          {/* Primary Neon Cyan Chamfered Manga CTA */}
          <button
            type="button"
            data-testid="splash-open-btn"
            disabled={isExiting}
            onClick={handleOpenPortfolio}
            className="splash-btn-float group relative inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 border-[2.5px] border-[#171717] bg-[#00FFFF] px-6 py-2.5 font-sans text-xs font-extrabold uppercase tracking-[0.08em] text-[#171717] shadow-[4px_4px_0_#171717] transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#171717] active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] disabled:opacity-50 sm:w-auto sm:min-w-[230px]"
          >
            <BookOpen className="h-4 w-4 shrink-0 text-[#171717]" strokeWidth={2.3} />
            <span>Open My Portfolio</span>
            <Play className="h-3.5 w-3.5 shrink-0 fill-[#171717] text-[#171717] transition-transform group-hover:translate-x-0.5" />
          </button>

          {/* Secondary Crisp White Manga CTA (Triggers 3D Paper Shatter!) */}
          <button
            type="button"
            data-testid="splash-skip-btn"
            disabled={isExiting}
            onClick={handleSkipIntro}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border-[2.5px] border-[#171717] bg-[#FFFFFF] px-5 py-2 font-sans text-xs font-extrabold uppercase tracking-[0.08em] text-[#171717] shadow-[4px_4px_0_#171717] transition-all hover:-translate-y-0.5 hover:bg-[#171717] hover:text-[#00FFFF] active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] disabled:opacity-50 sm:w-auto sm:min-w-[150px]"
          >
            <span>Skip Intro</span>
          </button>
        </div>

        {/* 6.0-Second Manga Sequence Progress Hairline */}
        <div className="mx-auto mt-2.5 h-1.5 w-full max-w-md overflow-hidden border border-[#171717] bg-[#FFFFFF]">
          <div
            className={`h-full w-full bg-[#00FFFF] ${
              reducedMotion ? "" : "splash-progress-bar"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
