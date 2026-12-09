"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  BookOpen,
  Bug,
  CheckCircle2,
  Code2,
  Play,
  Search,
  Shuffle,
  Sparkles,
  X,
} from "lucide-react";
import MangaInkIllustration, {
  type MangaInkVariant,
} from "@/components/storybook/MangaInkIllustration";

const SPLASH_DURATION_MS = 6000;
const SHATTER_CLEANUP_MS = 940;
const BOOK_REVEAL_CLEANUP_MS = 820;
const REDUCED_EXIT_MS = 260;

const QA_PILLARS = [
  "Test Case",
  "Automation",
  "API Testing",
  "Performance",
  "Bug Report",
] as const;

type SceneId = "hello" | "hunter" | "working" | "deliver";
type ExitMode = "idle" | "shatter" | "book-reveal" | "reduced-fade" | "done";

interface SplashSceneMeta {
  id: SceneId;
  variant: MangaInkVariant;
  badge: string;
  bubble: string;
  alt: string;
}

const SPLASH_SCENES: SplashSceneMeta[] = [
  {
    id: "hello",
    variant: "hello",
    badge: "Hi! Welcome",
    bubble: "Hi! I’m Bagus Andre — welcome to The QA Journey.",
    alt: "Monochrome ink manga portrait of Bagus Andre Nathanael greeting visitors",
  },
  {
    id: "hunter",
    variant: "pointing",
    badge: "Bug Hunter",
    bubble: "Inspecting edge cases, APIs & real user flows...",
    alt: "Monochrome ink manga illustration inspecting mobile app UI wireframes",
  },
  {
    id: "working",
    variant: "working",
    badge: "QA Engineering",
    bubble: "Manual precision + Playwright automation + SQL checks.",
    alt: "Monochrome ink manga illustration typing test automation on a laptop",
  },
  {
    id: "deliver",
    variant: "success",
    badge: "Ready to Ship",
    bubble: "Ensuring Quality, One Test at a Time.",
    alt: "Monochrome ink manga cover portrait ready to ship quality software",
  },
];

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
  isDotPaper: boolean;
  isInkAccented: boolean;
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

// 5x5 organic fractured paper mesh -> 16 interlocking irregular quadrilateral paper shards (0..100% seamless)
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
        isDotPaper: (r + c) % 2 === 0,
        isInkAccented: (r * 4 + c) % 3 === 1,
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

/**
 * THE QA JOURNEY — Animated Monochrome Seinen Ink Manga Splash Screen
 * - Appears on initial load & browser refresh; never replays during chapter flips.
 * - Features 4 auto-cycling & clickable monochrome seinen ink manga scenes with
 *   subtle pointer parallax tilt, orbiting QA badges, and crisp editorial typography.
 * - Target duration ~6s, with Open My Portfolio (3D Book Reveal) & Skip Intro (Paper Shatter).
 * - Zero audio autoplay; respects prefers-reduced-motion; isolated from book routing/state.
 */
export default function SplashScreen() {
  const [stage, setStage] = useState(0);
  const [exitMode, setExitMode] = useState<ExitMode>("idle");
  const [pageReady, setPageReady] = useState(false);
  const [durationElapsed, setDurationElapsed] = useState(false);
  const [shatterOrigin, setShatterOrigin] = useState({ x: 50, y: 50 });
  const [sceneIdx, setSceneIdx] = useState(0);
  const [manualShuffled, setManualShuffled] = useState(false);
  const [popKey, setPopKey] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const hasExitedRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const reducedMotion = useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => {};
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
          theme: "seinen-manga-ink",
          navigationType: navEntry?.type ?? "navigate",
        }),
      );
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  // Wait for genuine document readiness before auto-completing (no fake loading screen)
  useEffect(() => {
    if (document.readyState === "complete") {
      const frame = window.requestAnimationFrame(() => setPageReady(true));
      return () => window.cancelAnimationFrame(frame);
    }
    const handleLoad = () => setPageReady(true);
    window.addEventListener("load", handleLoad, { once: true });
    return () => window.removeEventListener("load", handleLoad);
  }, []);

  // Lock background scroll cleanly while splash is visible
  useEffect(() => {
    if (exitMode === "done") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [exitMode]);

  // 0.0s -> 6.0s staged Seinen Ink Manga timeline
  useEffect(() => {
    if (reducedMotion) {
      schedule(() => setStage(4), 120);
      schedule(() => setDurationElapsed(true), SPLASH_DURATION_MS);
      return clearAllTimers;
    }

    schedule(() => setStage(1), 700);
    schedule(() => setStage(2), 1900);
    schedule(() => setStage(3), 3300);
    schedule(() => setStage(4), 4400);
    schedule(() => setDurationElapsed(true), SPLASH_DURATION_MS);

    return clearAllTimers;
  }, [reducedMotion, schedule, clearAllTimers]);

  // Auto-cycle seinen ink manga scene across timeline unless user manually clicked to switch
  const activeSceneIndex = manualShuffled
    ? sceneIdx
    : stage <= 1
      ? 0
      : stage === 2
        ? 1
        : stage === 3
          ? 2
          : 3;

  const activeScene = SPLASH_SCENES[activeSceneIndex] || SPLASH_SCENES[0];

  const handleShuffleScene = useCallback(() => {
    if (hasExitedRef.current) return;
    setManualShuffled(true);
    setSceneIdx((prev) => (prev + 1) % SPLASH_SCENES.length);
    setPopKey((prev) => prev + 1);
  }, []);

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

  // Auto-enter portfolio once 6.0s has elapsed AND page is ready
  useEffect(() => {
    if (durationElapsed && pageReady && !hasExitedRef.current) {
      const frame = window.requestAnimationFrame(() => handleOpenPortfolio());
      return () => window.cancelAnimationFrame(frame);
    }
  }, [durationElapsed, pageReady, handleOpenPortfolio]);

  // Escape key triggers Paper Shatter Skip Intro anytime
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

  // Subtle 3D editorial card parallax toward pointer on desktop
  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (reducedMotion || exitMode !== "idle" || event.pointerType === "touch") return;
      const rect = event.currentTarget.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      setTilt({
        rx: Math.max(-6, Math.min(6, -ny * 11)),
        ry: Math.max(-6, Math.min(6, nx * 11)),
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

  if (exitMode === "done") return null;

  // =========================================================================
  // SKIP INTRO — 16-SHARD 3D PAPER SHATTER ANIMATION (Monochrome Manga Theme)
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
                filter: "drop-shadow(0 12px 18px rgba(23, 23, 23, 0.2))",
              } as React.CSSProperties
            }
          >
            <div
              className={`relative h-full w-full ${
                shard.isDotPaper ? "notion-dot-paper" : "bg-[#FFFFFF]"
              }`}
            >
              <div
                className="absolute inset-0 border-2 border-[#171717]/75"
                style={{
                  boxShadow: shard.isInkAccented
                    ? "inset 0 0 0 3px rgba(23, 23, 23, 0.2)"
                    : "inset 0 0 0 2px rgba(255, 255, 255, 0.92)",
                }}
              />
            </div>
          </div>
        ))}

        {inkParticles.map((particle) => (
          <span
            key={particle.id}
            className="splash-particle-animate absolute rounded-xs bg-[#171717] ring-1 ring-[#FFFFFF]/80"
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
  // MAIN ANIMATED SEINEN MONOCHROME INK MANGA SPLASH STAGE
  // =========================================================================
  const isExiting = exitMode !== "idle";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="THE QA JOURNEY — Monochrome Ink Manga Portfolio Opening"
      data-testid="manga-splash-screen"
      onPointerMove={handlePointerMove}
      className={`notion-dot-paper fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col overflow-hidden text-[#171717] select-none ${
        exitMode === "book-reveal"
          ? "splash-book-reveal pointer-events-none"
          : exitMode === "reduced-fade"
            ? "pointer-events-none opacity-0 transition-opacity duration-200"
            : ""
      }`}
    >
      {/* Top Minimalist Editorial Header Bar + Instant Skip Intro */}
      <header className="relative z-20 mx-auto flex w-full max-w-5xl shrink-0 items-center justify-between gap-2 px-4 pt-4 sm:px-8 sm:pt-5">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#171717] bg-[#171717] text-[#FFFFFF] shadow-[2px_2px_0_#D4D4D4]">
            <BookOpen className="h-4 w-4" strokeWidth={2.2} />
          </span>
          <div className="leading-tight">
            <p className="font-serif text-sm font-bold tracking-tight text-[#171717] sm:text-base">
              The QA Journey
            </p>
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#737373]">
              Monochrome Ink · Opening
            </p>
          </div>
        </div>

        <button
          type="button"
          data-testid="splash-skip-top-btn"
          disabled={isExiting}
          onClick={handleSkipIntro}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border-2 border-[#171717] bg-[#FFFFFF] px-3.5 py-1 font-sans text-xs font-bold text-[#171717] shadow-[2px_2px_0_#171717] transition-all hover:-translate-y-0.5 hover:bg-[#171717] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] disabled:opacity-50"
        >
          <span>Skip Intro</span>
          <X className="h-3.5 w-3.5" strokeWidth={2.4} />
        </button>
      </header>

      {/* Center Stage: Framed Seinen Ink Manga Panel + Orbiting QA Badges + Editorial Copy */}
      <main className="relative z-10 mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-2 sm:px-6">
        <div className="relative flex items-center justify-center" style={{ perspective: "900px" }}>
          {/* Floating Badge 1: Test Case (Top Left, sm+) */}
          <div
            aria-hidden="true"
            style={{ "--rot": "-5deg", "--fdur": "3.4s", "--fdelay": "0.1s" } as React.CSSProperties}
            className={`notion-doodle-float absolute -left-32 top-2 hidden items-center gap-1.5 rounded-xl border-2 border-[#171717] bg-[#FFFFFF] px-3 py-1.5 font-sans text-xs font-bold text-[#171717] shadow-[3px_3px_0_#171717] transition-all duration-500 sm:flex ${
              stage >= 2 ? "scale-100 opacity-100" : "scale-75 opacity-0"
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-[#171717]" strokeWidth={2.4} />
            <span>Test Case</span>
          </div>

          {/* Floating Badge 2: Bug Hunter (Top Right, sm+) */}
          <div
            aria-hidden="true"
            style={{ "--rot": "4deg", "--fdur": "3.1s", "--fdelay": "0.35s" } as React.CSSProperties}
            className={`notion-doodle-float absolute -right-36 top-4 hidden items-center gap-1.5 rounded-xl border-2 border-[#171717] bg-[#171717] px-3 py-1.5 font-sans text-xs font-bold text-[#FFFFFF] shadow-[3px_3px_0_#D4D4D4] transition-all duration-500 sm:flex ${
              stage >= 2 ? "scale-100 opacity-100" : "scale-75 opacity-0"
            }`}
          >
            <Bug className="h-3.5 w-3.5 text-[#FFFFFF]" strokeWidth={2.4} />
            <span>Bug Hunting!</span>
          </div>

          {/* Floating Badge 3: Automation (Bottom Left, sm+) */}
          <div
            aria-hidden="true"
            style={{ "--rot": "3.5deg", "--fdur": "3.6s", "--fdelay": "0.2s" } as React.CSSProperties}
            className={`notion-doodle-float absolute -left-36 bottom-6 hidden items-center gap-1.5 rounded-xl border-2 border-[#171717] bg-[#171717] px-3 py-1.5 font-sans text-xs font-bold text-[#FFFFFF] shadow-[3px_3px_0_#D4D4D4] transition-all duration-500 sm:flex ${
              stage >= 2 ? "scale-100 opacity-100" : "scale-75 opacity-0"
            }`}
          >
            <Code2 className="h-3.5 w-3.5 text-[#FFFFFF]" strokeWidth={2.4} />
            <span>Automation</span>
          </div>

          {/* Floating Badge 4: API & Perf (Bottom Right, sm+) */}
          <div
            aria-hidden="true"
            style={{ "--rot": "-4.5deg", "--fdur": "3.3s", "--fdelay": "0.45s" } as React.CSSProperties}
            className={`notion-doodle-float absolute -right-36 bottom-6 hidden items-center gap-1.5 rounded-xl border-2 border-[#171717] bg-[#FFFFFF] px-3 py-1.5 font-sans text-xs font-bold text-[#171717] shadow-[3px_3px_0_#171717] transition-all duration-500 sm:flex ${
              stage >= 2 ? "scale-100 opacity-100" : "scale-75 opacity-0"
            }`}
          >
            <Search className="h-3.5 w-3.5 text-[#171717]" strokeWidth={2.4} />
            <span>API & Perf</span>
          </div>

          {/* Clickable Monochrome Seinen Manga Panel (Click to switch scene + subtle 3D tilt) */}
          <button
            type="button"
            data-testid="splash-manga-avatar-btn"
            onClick={handleShuffleScene}
            title="Click to switch manga scene"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: "transform 180ms ease-out",
            }}
            className="group relative h-[204px] w-[204px] shrink-0 cursor-pointer rounded-2xl border-[2.5px] border-[#171717] bg-[#FFFFFF] p-2 shadow-[6px_6px_0_#171717] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] sm:h-[246px] sm:w-[246px]"
          >
            {/* Editorial Manga Panel Crop Marks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-2 top-2 z-10 h-3 w-3 border-l-2 border-t-2 border-[#171717]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 right-2 z-10 h-3 w-3 border-b-2 border-r-2 border-[#171717]"
            />

            <div
              key={popKey + activeSceneIndex * 10}
              className="notion-pop-spring h-full w-full overflow-hidden rounded-xl bg-white"
            >
              <MangaInkIllustration
                variant={activeScene.variant}
                alt={activeScene.alt}
                className="h-full w-full"
              />
            </div>

            {/* Minimalist Scene Switcher Pill */}
            <span className="absolute -bottom-3 right-3 z-20 inline-flex items-center gap-1 rounded-full border-2 border-[#171717] bg-[#FFFFFF] px-2.5 py-0.5 font-sans text-[10px] font-bold text-[#171717] shadow-[2px_2px_0_#171717] transition-all group-hover:scale-105 group-hover:bg-[#171717] group-hover:text-[#FFFFFF]">
              <Shuffle className="h-2.5 w-2.5" strokeWidth={2.5} />
              <span>{activeScene.badge}</span>
            </span>
          </button>
        </div>

        {/* Speech Bubble Narration (Morphs with Active Manga Scene) */}
        <div
          className={`mt-5 max-w-md rounded-2xl border-2 border-[#171717] bg-[#FFFFFF] px-4 py-2 text-center shadow-[3px_3px_0_#171717] transition-all duration-500 ${
            stage >= 1 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          <p className="font-sans text-xs font-semibold text-[#171717] sm:text-[13px]">
            “{activeScene.bubble}”
          </p>
        </div>

        {/* Identity Block: Name, Profession & Tagline */}
        <div
          className={`mt-4 text-center transition-all duration-500 ${
            stage >= 2 ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <h1 className="font-serif text-2xl font-bold tracking-tight text-[#171717] sm:text-4xl">
            Bagus Andre{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Nathanael</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0.5 -z-0 h-2.5 border-b-2 border-[#171717] bg-[#E5E5E5] sm:h-3"
              />
            </span>
          </h1>

          <p className="mt-1.5 inline-flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#525252] sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#171717]" />
            <span>Software Quality Assurance Engineer</span>
          </p>
        </div>

        {/* Minimalist QA Pillar Tags */}
        <div
          className={`mt-3.5 flex max-w-lg flex-wrap items-center justify-center gap-1.5 transition-all duration-500 ${
            stage >= 2 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          {QA_PILLARS.map((pillar, idx) => (
            <span
              key={pillar}
              style={{ transitionDelay: `${idx * 70}ms` }}
              className="rounded-full border border-[#171717]/25 bg-[#FFFFFF] px-2.5 py-0.5 font-sans text-[11px] font-semibold text-[#171717] shadow-[0_1px_0_#171717]"
            >
              ✓ {pillar}
            </span>
          ))}
        </div>
      </main>

      {/* Bottom Interactive Action Dock + 6s Progress Hairline */}
      <footer className="relative z-20 mx-auto w-full max-w-xl shrink-0 px-4 pb-5 pt-2 sm:px-6 sm:pb-6">
        <div
          className={`flex flex-col items-center justify-center gap-2.5 transition-all duration-500 sm:flex-row sm:gap-3.5 ${
            stage >= 3
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-3 opacity-0"
          }`}
        >
          <button
            type="button"
            data-testid="splash-open-btn"
            disabled={isExiting}
            onClick={handleOpenPortfolio}
            className="splash-btn-float group inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-full border-2 border-[#171717] bg-[#171717] px-6 py-2.5 font-sans text-xs font-extrabold uppercase tracking-[0.08em] text-[#FFFFFF] shadow-[4px_4px_0_#A3A3A3] transition-all hover:-translate-y-0.5 hover:bg-[#262626] hover:shadow-[6px_6px_0_#A3A3A3] active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] disabled:opacity-50 sm:w-auto sm:min-w-[230px]"
          >
            <BookOpen className="h-4 w-4 shrink-0 text-[#FFFFFF]" strokeWidth={2.3} />
            <span>Open My Portfolio</span>
            <Play className="h-3.5 w-3.5 shrink-0 fill-[#FFFFFF] text-[#FFFFFF] transition-transform group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            data-testid="splash-skip-btn"
            disabled={isExiting}
            onClick={handleSkipIntro}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#171717] bg-[#FFFFFF] px-5 py-2 font-sans text-xs font-extrabold uppercase tracking-[0.08em] text-[#171717] shadow-[4px_4px_0_#171717] transition-all hover:-translate-y-0.5 hover:bg-[#171717] hover:text-[#FFFFFF] active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] disabled:opacity-50 sm:w-auto sm:min-w-[148px]"
          >
            <span>Skip Intro</span>
          </button>
        </div>

        {/* 6.0-Second Minimalist Progress Hairline */}
        <div className="mx-auto mt-3.5 h-1.5 w-full max-w-sm overflow-hidden rounded-full border border-[#171717]/80 bg-[#FFFFFF]">
          <div
            className={`h-full w-full bg-[#171717] ${
              reducedMotion ? "" : "splash-progress-bar"
            }`}
          />
        </div>
      </footer>
    </div>
  );
}
