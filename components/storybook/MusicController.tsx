"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { AlertCircle, Music, Pause, Play, Square, Volume2, VolumeX } from "lucide-react";
import {
  CHAPTER_MUSIC_MAP,
  resolveMusicKeyForChapter,
  type ChapterMusicKey,
} from "@/data/music";
import { audioManager, type AudioManagerState } from "@/lib/audio-manager";
import type { Chapter } from "@/types/storybook";

interface MusicControllerProps {
  currentChapter?: Chapter;
  nextChapter?: Chapter;
}

const SERVER_SNAPSHOT: AudioManagerState = {
  currentTrack: CHAPTER_MUSIC_MAP.opening,
  isPlaying: false,
  isPaused: false,
  isStopped: true,
  isMuted: false,
  volume: 0.65,
  awaitingUnlock: false,
  hasUserActivated: false,
  isTransitioning: false,
  error: null,
};

/**
 * Minimalist Pure White × Neon Cyan Global Chapter BGM Controller.
 * Connected to the single global `audioManager` singleton.
 * - Auto-plays on initial load (with automatic first-gesture unlock if Chrome defers autoplay).
 * - Dedicated Pause / Resume and Stop controls + Mute/Unmute + Volume slider.
 * - Switches track smoothly with fade-out/fade-in when chapter changes while active.
 * - Preserves Pause, Stop, Mute, and Volume across chapter navigation.
 */
export default function MusicController({
  currentChapter,
  nextChapter,
}: MusicControllerProps) {
  const audioState = useSyncExternalStore(
    audioManager.subscribe,
    audioManager.getSnapshot,
    () => SERVER_SNAPSHOT,
  );

  const activeKey: ChapterMusicKey = resolveMusicKeyForChapter(currentChapter);
  const nextKey: ChapterMusicKey | undefined = nextChapter
    ? resolveMusicKeyForChapter(nextChapter)
    : undefined;

  useEffect(() => {
    audioManager.initAutoplay();
  }, []);

  useEffect(() => {
    audioManager.setChapter(activeKey, nextKey);
  }, [activeKey, nextKey]);

  const isAudible = audioState.isPlaying && !audioState.isMuted && audioState.volume > 0;
  const volumePercent = Math.round((audioState.isMuted ? 0 : audioState.volume) * 100);

  const statusText = audioState.isPlaying
    ? audioState.isMuted
      ? "Muted"
      : "Now Playing"
    : audioState.isPaused
      ? "Paused"
      : audioState.awaitingUnlock
        ? "Auto-Play Siap · Klik layar / Play"
        : "Stopped";

  const playButtonLabel = audioState.isPlaying
    ? "Jeda musik latar"
    : audioState.isPaused
      ? "Lanjutkan musik latar"
      : "Putar musik latar";

  const playButtonShortText = audioState.isPlaying
    ? "Pause"
    : audioState.isPaused
      ? "Resume"
      : "Play";

  return (
    <section
      aria-label="Pengontrol musik latar buku portofolio"
      data-testid="bgm-controller"
      className="relative z-30 mb-3 w-full"
    >
      <div className="card-3d flex flex-col gap-2 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:py-2">
        {/* Top Row (Mobile) / Left (Desktop): Play/Resume/Pause + Stop + Equalizer + Track & Chapter Indicator */}
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <button
            type="button"
            data-testid="bgm-play-btn"
            onClick={() => void audioManager.togglePlay()}
            aria-label={playButtonLabel}
            aria-pressed={audioState.isPlaying}
            className="btn-3d-primary h-8 shrink-0 rounded-full px-3 font-sans text-[11px] font-bold"
          >
            {audioState.isPlaying ? (
              <Pause className="h-3.5 w-3.5 text-[#171717]" />
            ) : (
              <Play className="h-3.5 w-3.5 text-[#171717]" />
            )}
            <span>{playButtonShortText}</span>
          </button>

          <button
            type="button"
            data-testid="bgm-stop-btn"
            onClick={() => audioManager.stop()}
            disabled={audioState.isStopped && !audioState.isPlaying && !audioState.isPaused}
            aria-label="Hentikan musik latar"
            title="Stop musik"
            className="btn-3d-secondary h-8 w-8 shrink-0 rounded-full p-0"
          >
            <Square className="h-3 w-3 fill-current text-[#171717]" />
          </button>

          {/* Subtle Equalizer Visualization */}
          <div
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-end justify-center gap-[2px] rounded-lg border border-[#EEEEEE] bg-[#171717] px-1.5 pb-1.5 pt-1"
          >
            {isAudible ? (
              <>
                <span
                  className="bgm-eq-bar h-full w-[3px] rounded-full bg-[#00FFFF]"
                  style={{ animationDelay: "0ms" }}
                />
                <span
                  className="bgm-eq-bar h-full w-[3px] rounded-full bg-[#00FFFF]"
                  style={{ animationDelay: "180ms" }}
                />
                <span
                  className="bgm-eq-bar h-full w-[3px] rounded-full bg-[#00FFFF]"
                  style={{ animationDelay: "360ms" }}
                />
                <span
                  className="bgm-eq-bar h-full w-[3px] rounded-full bg-[#00FFFF]"
                  style={{ animationDelay: "120ms" }}
                />
              </>
            ) : (
              <Music className="h-3.5 w-3.5 text-[#00FFFF]" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span
                data-testid="bgm-chapter-label"
                className="shrink-0 whitespace-nowrap rounded-full bg-[#00FFFF] px-2 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.06em] text-[#171717]"
              >
                {audioState.currentTrack.chapterLabel}
              </span>
              <span
                data-testid="bgm-status-label"
                className="truncate font-sans text-[10px] font-semibold uppercase tracking-[0.06em] text-[#737373]"
              >
                {statusText}
              </span>
            </div>
            <p
              data-testid="bgm-track-name"
              className="mt-0.5 truncate font-sans text-xs font-semibold text-[#171717]"
            >
              {audioState.currentTrack.title}
            </p>
          </div>
        </div>

        {/* Bottom Row (Mobile) / Right (Desktop): Mute / Unmute + Volume Slider */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[#EEEEEE] pt-2 sm:justify-end sm:border-t-0 sm:pt-0">
          <button
            type="button"
            data-testid="bgm-mute-btn"
            onClick={() => audioManager.toggleMute()}
            aria-label={audioState.isMuted ? "Aktifkan suara musik" : "Bisukan musik"}
            aria-pressed={audioState.isMuted}
            className="btn-3d-secondary h-8 w-8 shrink-0 rounded-full p-0"
          >
            {audioState.isMuted || audioState.volume === 0 ? (
              <VolumeX className="h-3.5 w-3.5 text-[#525252]" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
            )}
          </button>

          <div className="flex flex-1 items-center gap-2 sm:flex-initial">
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={volumePercent}
              data-testid="bgm-volume-slider"
              aria-label="Volume musik latar"
              onChange={(e) => {
                const pct = Number(e.target.value);
                audioManager.setVolume(pct / 100);
              }}
              className="bgm-range h-1.5 flex-1 cursor-pointer rounded-full bg-[#EEEEEE] sm:w-24 sm:flex-initial"
            />
            <span
              data-testid="bgm-volume-value"
              className="w-8 shrink-0 text-right font-sans text-[11px] font-semibold tabular-nums text-[#525252]"
            >
              {volumePercent}%
            </span>
          </div>
        </div>
      </div>

      {/* Graceful Error Fallback */}
      {audioState.error && (
        <p
          role="status"
          data-testid="bgm-error-fallback"
          className="mt-1 flex items-center gap-1.5 px-2 font-sans text-[11px] font-medium text-[#525252]"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#171717]" />
          <span>{audioState.error}</span>
        </p>
      )}
    </section>
  );
}
