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

type ExpressionId = "hello" | "hunter" | "thinking" | "deliver";
type ExitMode = "idle" | "shatter" | "book-reveal" | "reduced-fade" | "done";

interface ExpressionMeta {
  id: ExpressionId;
  badge: string;
  bubble: string;
}

const EXPRESSIONS: ExpressionMeta[] = [
  {
    id: "hello",
    badge: "Hi! Welcome",
    bubble: "Hi! I’m Bagus Andre — welcome to The QA Journey.",
  },
  {
    id: "hunter",
    badge: "Bug Hunter",
    bubble: "Inspecting edge cases, APIs & real user flows...",
  },
  {
    id: "thinking",
    badge: "QA Engineering",
    bubble: "Manual precision + Playwright automation + SQL checks.",
  },
  {
    id: "deliver",
    badge: "Ready to Ship",
    bubble: "Ensuring Quality, One Test at a Time.",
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
        isCyanAccented: (r * 4 + c) % 3 === 1,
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
 * Hand-drawn Notion Faces SVG Avatar (Bagus Andre Nathanael — QA Engineer).
 * Pure black-and-white Notion ink illustration with round glasses, messy hair,
 * deep-navy scarf, blinking eyes, cyan glass glint, and 4 morphing expressions.
 */
function NotionFaceAvatar({
  expression,
  popKey,
  pupilOffset,
}: {
  expression: ExpressionId;
  popKey: number;
  pupilOffset: { x: number; y: number };
}) {
  const px = expression === "thinking" ? 3.5 : pupilOffset.x;
  const py = expression === "thinking" ? -3 : pupilOffset.y;

  return (
    <svg
      key={popKey}
      viewBox="0 0 280 280"
      role="img"
      aria-label="Notion Faces animated illustration of Bagus Andre Nathanael"
      className="notion-pop-spring h-full w-full overflow-visible"
    >
      <defs>
        <clipPath id="notion-avatar-circle">
          <circle cx="140" cy="144" r="114" />
        </clipPath>
        <clipPath id="notion-left-lens">
          <circle cx="115" cy="134" r="18" />
        </clipPath>
        <clipPath id="notion-right-lens">
          <circle cx="165" cy="134" r="18" />
        </clipPath>
      </defs>

      {/* Offset Solid Black Ink Notion Accent Circle */}
      <circle cx="146" cy="150" r="112" fill="#171717" />

      {/* Crisp Pure White Hand-Drawn Portrait Frame */}
      <circle
        cx="140"
        cy="144"
        r="114"
        fill="#FFFFFF"
        stroke="#171717"
        strokeWidth="4"
        className="notion-stroke-draw"
      />

      {/* Clipped Notion Portrait Bust */}
      <g clipPath="url(#notion-avatar-circle)">
        {/* Subtle Notion paper stipple dots inside background */}
        <circle cx="66" cy="96" r="2.2" fill="#171717" opacity="0.22" />
        <circle cx="216" cy="100" r="2.2" fill="#171717" opacity="0.22" />
        <circle cx="58" cy="176" r="2" fill="#171717" opacity="0.3" />
        <circle cx="222" cy="172" r="2.4" fill="#171717" opacity="0.3" />

        <g className="notion-face-bob" style={{ transformOrigin: "140px 210px" }}>
          {/* Black Jacket / Hoodie Shoulders */}
          <path
            d="M52 276 C58 228 88 206 140 206 C192 206 222 228 228 276 Z"
            fill="#171717"
            stroke="#171717"
            strokeWidth="3.6"
            strokeLinejoin="round"
          />
          {/* Minimalist white hoodie lapel lines */}
          <path
            d="M114 218 L124 268 M166 218 L156 268"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.75"
          />
          <circle cx="124" cy="248" r="2.2" fill="#FFFFFF" />
          <circle cx="156" cy="248" r="2.2" fill="#FFFFFF" />

          {/* Neck */}
          <path
            d="M125 184 L125 212 C125 220 155 220 155 212 L155 184 Z"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          {/* Soft ink chin shadow */}
          <path
            d="M126 192 C133 198 147 198 154 192 L154 200 C147 205 133 205 126 200 Z"
            fill="#171717"
            opacity="0.14"
          />

          {/* Signature Cozy Scarf in Pure Monochrome Ink with Hand-Drawn White Stitch */}
          <path
            d="M95 206 C106 195 174 195 185 206 C192 214 188 232 176 235 C154 240 124 240 104 234 C92 230 88 214 95 206 Z"
            fill="#262626"
            stroke="#171717"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M107 215 C126 221 156 221 175 214"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.9"
          />
          <path
            d="M148 228 L166 266 L142 266 L132 232 Z"
            fill="#262626"
            stroke="#171717"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />

          {/* Ears */}
          <path
            d="M89 128 C78 128 77 148 89 151"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M85 135 C82 138 83 144 87 145"
            fill="none"
            stroke="#171717"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M191 128 C202 128 203 148 191 151"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M195 135 C198 138 197 144 193 145"
            fill="none"
            stroke="#171717"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Face Shape (Clean Notion Hand-Drawn Oval) */}
          <path
            d="M89 122 C89 85 110 70 140 70 C170 70 191 85 191 122 C191 163 171 193 140 195 C109 193 89 163 89 122 Z"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth="3.6"
            strokeLinejoin="round"
          />

          {/* Minimalist Monochrome Ink Hatch Cheek Marks (Friendly / Deliver expressions) */}
          {(expression === "hello" || expression === "deliver") && (
            <g stroke="#171717" strokeWidth="1.8" strokeLinecap="round" opacity="0.28">
              <path d="M99 156 L103 151 M104 157 L108 152" />
              <path d="M172 157 L176 152 M177 156 L181 151" />
            </g>
          )}

          {/* Back / Side Hair Volume */}
          <path
            d="M82 128 C74 102 82 68 112 56 C132 48 164 49 182 62 C202 76 206 105 196 130 C193 116 189 102 183 94 C166 86 116 86 98 94 C91 102 87 116 82 128 Z"
            fill="#171717"
            stroke="#171717"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Front Messy Ink Bangs (Iconic Notion Faces Bold Ink Fill) */}
          <path
            d="M84 114 C86 78 106 54 140 53 C172 52 195 74 196 114 C188 102 182 96 176 92 C173 102 167 109 158 113 C158 103 155 95 149 90 C143 102 134 111 122 115 C124 105 123 96 119 91 C111 101 102 109 92 114 Z"
            fill="#171717"
            stroke="#171717"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Playful Stray Ink Tufts on Top */}
          <path
            d="M126 55 C122 44 134 40 144 47 M156 56 C164 46 175 49 172 59"
            fill="none"
            stroke="#171717"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          {/* Minimalist White Ink Shine Strokes in Hair */}
          <path
            d="M112 72 C122 66 135 64 146 66 M158 69 C165 71 171 75 175 80"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* Expressive Eyebrows */}
          {expression === "hello" && (
            <g stroke="#171717" strokeWidth="3.2" strokeLinecap="round" fill="none">
              <path d="M103 111 Q115 106 126 110" />
              <path d="M154 110 Q165 106 177 111" />
            </g>
          )}
          {expression === "hunter" && (
            <g stroke="#171717" strokeWidth="3.4" strokeLinecap="round" fill="none">
              <path d="M103 111 Q115 108 127 114" />
              <path d="M153 112 Q165 103 178 108" />
            </g>
          )}
          {expression === "thinking" && (
            <g stroke="#171717" strokeWidth="3.2" strokeLinecap="round" fill="none">
              <path d="M103 113 Q115 111 126 113" />
              <path d="M154 108 Q165 103 177 107" />
            </g>
          )}
          {expression === "deliver" && (
            <g stroke="#171717" strokeWidth="3.2" strokeLinecap="round" fill="none">
              <path d="M103 109 Q115 103 126 108" />
              <path d="M154 108 Q165 103 177 109" />
            </g>
          )}

          {/* Eyes (Animated Blinking + Dynamic Expression) */}
          <g>
            {/* Left Eye */}
            <g className="notion-eye-blink">
              <ellipse
                cx={115 + px}
                cy={134 + py}
                rx={expression === "hunter" ? 4.4 : 4.2}
                ry={expression === "hunter" ? 4.4 : 5.2}
                fill="#171717"
              />
              <circle cx={113.5 + px} cy={131.8 + py} r="1.5" fill="#FFFFFF" />
            </g>

            {/* Right Eye (Happy Wink on 'deliver'!) */}
            {expression === "deliver" ? (
              <path
                d="M157 135 Q165 127 173 135"
                fill="none"
                stroke="#171717"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            ) : (
              <g className="notion-eye-blink">
                <ellipse
                  cx={165 + px}
                  cy={134 + py}
                  rx={expression === "hunter" ? 4.4 : 4.2}
                  ry={expression === "hunter" ? 4.4 : 5.2}
                  fill="#171717"
                />
                <circle cx={163.5 + px} cy={131.8 + py} r="1.5" fill="#FFFFFF" />
              </g>
            )}
          </g>

          {/* Iconic Round Glasses + Subtle Cyan Lens Glint */}
          <g>
            {/* Lens fill subtle glass tint */}
            <circle cx="115" cy="134" r="18" fill="#FFFFFF" fillOpacity="0.18" />
            <circle cx="165" cy="134" r="18" fill="#FFFFFF" fillOpacity="0.18" />

            {/* Animated Subtle Monochrome Glass Glint */}
            <g clipPath="url(#notion-left-lens)" className="notion-glint">
              <line
                x1="102"
                y1="149"
                x2="124"
                y2="119"
                stroke="#D4D4D4"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </g>
            <g clipPath="url(#notion-right-lens)" className="notion-glint">
              <line
                x1="152"
                y1="149"
                x2="174"
                y2="119"
                stroke="#D4D4D4"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </g>

            {/* Crisp Round Black-Ink Frames */}
            <circle
              cx="115"
              cy="134"
              r="18"
              fill="none"
              stroke="#171717"
              strokeWidth="3.3"
            />
            <circle
              cx="165"
              cy="134"
              r="18"
              fill="none"
              stroke="#171717"
              strokeWidth="3.3"
            />
            {/* Nose Bridge & Temple Arms */}
            <path
              d="M133 133 Q140 128 147 133 M97 132 L89 130 M183 132 L191 130"
              fill="none"
              stroke="#171717"
              strokeWidth="3.1"
              strokeLinecap="round"
            />
          </g>

          {/* Minimalist Hand-Drawn Notion Nose */}
          <path
            d="M140 138 C143 145 143 150 137 152"
            fill="none"
            stroke="#171717"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Morphing Notion Mouth */}
          {expression === "hello" && (
            <path
              d="M126 165 Q140 177 154 165"
              fill="none"
              stroke="#171717"
              strokeWidth="3.3"
              strokeLinecap="round"
            />
          )}
          {expression === "hunter" && (
            <path
              d="M129 167 Q143 172 155 163"
              fill="none"
              stroke="#171717"
              strokeWidth="3.3"
              strokeLinecap="round"
            />
          )}
          {expression === "thinking" && (
            <path
              d="M132 168 Q140 165 149 169"
              fill="none"
              stroke="#171717"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          )}
          {expression === "deliver" && (
            <path
              d="M124 163 Q140 181 156 163 Z"
              fill="#171717"
              stroke="#171717"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          )}
          {expression === "deliver" && (
            <path d="M130 165 L150 165" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          )}
        </g>
      </g>

      {/* Hand-Drawn Monochrome Ink Sparkle Accent Outside Frame */}
      <path
        d="M236 52 L240 62 L250 66 L240 70 L236 80 L232 70 L222 66 L232 62 Z"
        fill="#171717"
        stroke="#171717"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="46" cy="70" r="5" fill="#FFFFFF" stroke="#171717" strokeWidth="2.5" />
    </svg>
  );
}

export default function SplashScreen() {
  // Timeline stages: 0 (0.0-0.8s), 1 (0.8-2.0s), 2 (2.0-3.5s), 3 (3.5-4.5s), 4 (4.5-6.0s)
  const [stage, setStage] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [expressionIdx, setExpressionIdx] = useState(0);
  const [manualShuffled, setManualShuffled] = useState(false);
  const [popKey, setPopKey] = useState(0);
  const [exitMode, setExitMode] = useState<ExitMode>("idle");
  const [shatterOrigin, setShatterOrigin] = useState({ x: 50, y: 50 });
  const [durationElapsed, setDurationElapsed] = useState(false);
  const [pageReady, setPageReady] = useState(false);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });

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
          theme: "notion-faces",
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

  // 0.0s -> 6.0s staged Notion Faces timeline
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

  // Auto-cycle Notion Face expression across timeline unless user manually shuffled it
  const activeExpressionIndex = manualShuffled
    ? expressionIdx
    : stage <= 1
      ? 0
      : stage === 2
        ? 1
        : stage === 3
          ? 2
          : 3;

  const activeExpression = EXPRESSIONS[activeExpressionIndex] || EXPRESSIONS[0];

  const handleShuffleFace = useCallback(() => {
    if (hasExitedRef.current) return;
    setManualShuffled(true);
    setExpressionIdx((prev) => (prev + 1) % EXPRESSIONS.length);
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

  // Subtle eye-tracking towards cursor on desktop!
  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (reducedMotion || exitMode !== "idle" || event.pointerType === "touch") return;
      const rect = event.currentTarget.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      setPupilOffset({
        x: Math.max(-3.5, Math.min(3.5, nx * 7)),
        y: Math.max(-2.5, Math.min(2.5, ny * 5)),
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
  // SKIP INTRO — 16-SHARD 3D PAPER SHATTER ANIMATION (Notion Dot-Paper Theme)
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
                  boxShadow: shard.isCyanAccented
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
  // MAIN ANIMATED NOTION FACES SPLASH STAGE (Pure Monochrome Black & White)
  // =========================================================================
  const isExiting = exitMode !== "idle";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="THE QA JOURNEY — Notion Faces Portfolio Opening"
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
      {/* Top Minimalist Notion Header Bar + Instant Skip Intro */}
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
              Notion Faces · Opening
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

      {/* Center Stage: Animated Notion Face + Floating QA Doodles + Editorial Copy */}
      <main className="relative z-10 mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-2 sm:px-6">
        {/* Interactive Notion Face Avatar + Orbiting Hand-Drawn QA Doodles */}
        <div className="relative flex items-center justify-center">
          {/* Floating Doodle 1: Test Case (Top Left, sm+) */}
          <div
            aria-hidden="true"
            style={{ "--rot": "-6deg", "--fdur": "3.4s", "--fdelay": "0.1s" } as React.CSSProperties}
            className={`notion-doodle-float absolute -left-28 top-2 hidden items-center gap-1.5 rounded-xl border-2 border-[#171717] bg-[#FFFFFF] px-3 py-1.5 font-sans text-xs font-bold text-[#171717] shadow-[3px_3px_0_#171717] transition-all duration-500 sm:flex ${
              stage >= 2 ? "scale-100 opacity-100" : "scale-75 opacity-0"
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-[#171717]" strokeWidth={2.4} />
            <span>Test Case</span>
          </div>

          {/* Floating Doodle 2: Bug Hunter (Top Right, sm+) */}
          <div
            aria-hidden="true"
            style={{ "--rot": "5deg", "--fdur": "3.1s", "--fdelay": "0.35s" } as React.CSSProperties}
            className={`notion-doodle-float absolute -right-32 top-4 hidden items-center gap-1.5 rounded-xl border-2 border-[#171717] bg-[#171717] px-3 py-1.5 font-sans text-xs font-bold text-[#FFFFFF] shadow-[3px_3px_0_#D4D4D4] transition-all duration-500 sm:flex ${
              stage >= 2 ? "scale-100 opacity-100" : "scale-75 opacity-0"
            }`}
          >
            <Bug className="h-3.5 w-3.5 text-[#FFFFFF]" strokeWidth={2.4} />
            <span>Bug Hunting!</span>
          </div>

          {/* Floating Doodle 3: Automation (Bottom Left, sm+) */}
          <div
            aria-hidden="true"
            style={{ "--rot": "4deg", "--fdur": "3.6s", "--fdelay": "0.2s" } as React.CSSProperties}
            className={`notion-doodle-float absolute -left-32 bottom-6 hidden items-center gap-1.5 rounded-xl border-2 border-[#171717] bg-[#171717] px-3 py-1.5 font-sans text-xs font-bold text-[#FFFFFF] shadow-[3px_3px_0_#D4D4D4] transition-all duration-500 sm:flex ${
              stage >= 2 ? "scale-100 opacity-100" : "scale-75 opacity-0"
            }`}
          >
            <Code2 className="h-3.5 w-3.5 text-[#FFFFFF]" strokeWidth={2.4} />
            <span>Automation</span>
          </div>

          {/* Floating Doodle 4: API & Perf (Bottom Right, sm+) */}
          <div
            aria-hidden="true"
            style={{ "--rot": "-5deg", "--fdur": "3.3s", "--fdelay": "0.45s" } as React.CSSProperties}
            className={`notion-doodle-float absolute -right-32 bottom-6 hidden items-center gap-1.5 rounded-xl border-2 border-[#171717] bg-[#FFFFFF] px-3 py-1.5 font-sans text-xs font-bold text-[#171717] shadow-[3px_3px_0_#171717] transition-all duration-500 sm:flex ${
              stage >= 2 ? "scale-100 opacity-100" : "scale-75 opacity-0"
            }`}
          >
            <Search className="h-3.5 w-3.5 text-[#171717]" strokeWidth={2.4} />
            <span>API & Perf</span>
          </div>

          {/* Clickable Notion Face Portrait (Click to shuffle expression like Notion Faces!) */}
          <button
            type="button"
            data-testid="notion-face-avatar-btn"
            onClick={handleShuffleFace}
            title="Click to switch Notion Face expression"
            className="group relative h-[196px] w-[196px] shrink-0 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] sm:h-[238px] sm:w-[238px]"
          >
            <NotionFaceAvatar
              expression={activeExpression.id}
              popKey={popKey + activeExpressionIndex * 10}
              pupilOffset={pupilOffset}
            />

            {/* Tiny Notion Faces Shuffle Pill */}
            <span className="absolute -bottom-1 right-2 inline-flex items-center gap-1 rounded-full border-2 border-[#171717] bg-[#FFFFFF] px-2.5 py-0.5 font-sans text-[10px] font-bold text-[#171717] shadow-[2px_2px_0_#171717] transition-all group-hover:scale-105 group-hover:bg-[#171717] group-hover:text-[#FFFFFF]">
              <Shuffle className="h-2.5 w-2.5" strokeWidth={2.5} />
              <span>{activeExpression.badge}</span>
            </span>
          </button>
        </div>

        {/* Speech Bubble (Morphs with Notion Face Expression) */}
        <div
          className={`mt-4 max-w-md rounded-2xl border-2 border-[#171717] bg-[#FFFFFF] px-4 py-2 text-center shadow-[3px_3px_0_#171717] transition-all duration-500 ${
            stage >= 1 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          <p className="font-sans text-xs font-semibold text-[#171717] sm:text-[13px]">
            “{activeExpression.bubble}”
          </p>
        </div>

        {/* Identity Block: Name, Profession & Tagline (Reveals crisply at Stage 2/3) */}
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

        {/* Minimalist Notion QA Pillar Tags (Stage 2+, always legible on Mobile & Desktop) */}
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

      {/* Bottom Interactive Notion Action Dock + 6s Progress Hairline */}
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

        {/* 6.0-Second Minimalist Notion Progress Hairline */}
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
