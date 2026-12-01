"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { AlertCircle, Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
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
  isMuted: false,
  volume: 0.45,
  hasUserActivated: false,
  isTransitioning: false,
  error: null,
};

/**
 * Minimalist Pure White × Neon Cyan Global Chapter BGM Controller.
 * Connected to the single global `audioManager` singleton.
 * - Never autoplays before explicit Play click.
 * - Switches track smoothly with fade-out/fade-in when chapter changes while active.
 * - Preserves Pause, Mute, and Volume across chapter navigation.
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
    audioManager.setChapter(activeKey, nextKey);
  }, [activeKey, nextKey]);

  const isAudible = audioState.isPlaying && !audioState.isMuted && audioState.volume > 0;
  const volumePercent = Math.round((audioState.isMuted ? 0 : audioState.volume) * 100);

  return (
    <section
      aria-label="Pengontrol musik latar buku portofolio"
      data-testid="bgm-controller"
      className="relative z-30 mt-3 w-full"
    >
      <div className="card-3d flex flex-wrap items-center justify-between gap-2.5 px-3.5 py-2.5 sm:px-4">
        {/* Left: Play/Pause + Audio Visualizer + Track & Chapter Indicator */}
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <button
            type="button"
            data-testid="bgm-play-btn"
            onClick={() => void audioManager.togglePlay()}
            aria-label={audioState.isPlaying ? "Jeda musik latar" : "Putar musik latar"}
            aria-pressed={audioState.isPlaying}
            className="btn-3d-primary h-9 w-9 shrink-0 rounded-full p-0"
          >
            {audioState.isPlaying ? (
              <Pause className="h-4 w-4 text-[#171717]" />
            ) : (
              <Play className="ml-0.5 h-4 w-4 text-[#171717]" />
            )}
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
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                data-testid="bgm-chapter-label"
                className="rounded-full bg-[#00FFFF] px-2 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.06em] text-[#171717]"
              >
                {audioState.currentTrack.chapterLabel}
              </span>
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                {audioState.isPlaying
                  ? audioState.isMuted
                    ? "Muted"
                    : "Now Playing"
                  : "Ambient BGM"}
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

        {/* Right: Mute / Unmute + Volume Slider */}
        <div className="flex shrink-0 items-center gap-2">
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

          <div className="flex items-center gap-1.5">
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
              className="bgm-range h-1.5 w-20 cursor-pointer rounded-full bg-[#EEEEEE] sm:w-24"
            />
            <span
              data-testid="bgm-volume-value"
              className="w-8 text-right font-sans text-[11px] font-semibold tabular-nums text-[#525252]"
            >
              {volumePercent}%
            </span>
          </div>
        </div>
      </div>

      {/* Graceful Error Fallback (never blocks reading or navigation) */}
      {audioState.error && (
        <p
          role="status"
          data-testid="bgm-error-fallback"
          className="mt-1.5 flex items-center gap-1.5 px-2 font-sans text-[11px] font-medium text-[#525252]"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#171717]" />
          <span>{audioState.error}</span>
        </p>
      )}
    </section>
  );
}
