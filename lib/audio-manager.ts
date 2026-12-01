import { CHAPTER_MUSIC_MAP, type ChapterMusicKey, type ChapterMusicTrack } from "@/data/music";

export interface AudioManagerState {
  currentTrack: ChapterMusicTrack;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  hasUserActivated: boolean;
  isTransitioning: boolean;
  error: string | null;
}

type Listener = () => void;

const VOLUME_STORAGE_KEY = "storybook-bgm-volume";
const FADE_OUT_MS = 380;
const FADE_IN_MS = 520;
const FADE_STEP_MS = 30;

/**
 * Single Global Audio Manager for Chapter-Based Background Music.
 * - Never forces autoplay before user explicitly clicks Play.
 * - Crossfades (fade-out -> fade-in) smoothly on chapter track change only when active.
 * - Guarantees zero simultaneous tracks playing at full volume.
 * - Respects Pause and Mute strictly across all chapter transitions.
 * - Prevents accidental restarts when navigating within the same chapter music group.
 * - Cleans up all timers and event listeners to avoid memory leaks.
 */
class StorybookAudioManager {
  private activeAudio: HTMLAudioElement | null = null;
  private outgoingAudio: HTMLAudioElement | null = null;
  private preloadedUrls = new Set<string>();
  private preloadEl: HTMLAudioElement | null = null;

  private activeFadeTimer: number | null = null;
  private outgoingFadeTimer: number | null = null;
  private activeErrorHandler: (() => void) | null = null;

  private listeners = new Set<Listener>();
  private state: AudioManagerState = {
    currentTrack: CHAPTER_MUSIC_MAP.opening,
    isPlaying: false,
    isMuted: false,
    volume: 0.45,
    hasUserActivated: false,
    isTransitioning: false,
    error: null,
  };

  constructor() {
    if (typeof window !== "undefined") {
      try {
        const saved = window.localStorage.getItem(VOLUME_STORAGE_KEY);
        if (saved !== null) {
          const parsed = Number(saved);
          if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) {
            this.state = { ...this.state, volume: parsed };
          }
        }
      } catch {
        // Ignore storage restrictions
      }
    }
  }

  public getSnapshot = (): AudioManagerState => {
    return this.state;
  };

  public subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  private emit(partial: Partial<AudioManagerState>) {
    this.state = { ...this.state, ...partial };
    this.listeners.forEach((listener) => listener());
  }

  private clearActiveFade() {
    if (this.activeFadeTimer !== null && typeof window !== "undefined") {
      window.clearInterval(this.activeFadeTimer);
      this.activeFadeTimer = null;
    }
  }

  private clearOutgoingFade() {
    if (this.outgoingFadeTimer !== null && typeof window !== "undefined") {
      window.clearInterval(this.outgoingFadeTimer);
      this.outgoingFadeTimer = null;
    }
  }

  private disposeAudio(audio: HTMLAudioElement | null, errorHandler?: (() => void) | null) {
    if (!audio) return;
    if (errorHandler) {
      audio.removeEventListener("error", errorHandler);
    }
    try {
      audio.pause();
      audio.src = "";
      audio.load();
    } catch {
      // Ignore cleanup error
    }
  }

  private fadeVolume(
    audio: HTMLAudioElement,
    from: number,
    to: number,
    durationMs: number,
    slot: "active" | "outgoing",
    onComplete?: () => void,
  ) {
    if (typeof window === "undefined") {
      audio.volume = Math.max(0, Math.min(1, to));
      onComplete?.();
      return;
    }

    if (slot === "active") this.clearActiveFade();
    else this.clearOutgoingFade();

    const steps = Math.max(1, Math.round(durationMs / FADE_STEP_MS));
    let currentStep = 0;
    audio.volume = Math.max(0, Math.min(1, from));

    const timer = window.setInterval(() => {
      currentStep += 1;
      const ratio = Math.min(1, currentStep / steps);
      const nextVol = from + (to - from) * ratio;
      audio.volume = Math.max(0, Math.min(1, nextVol));

      if (ratio >= 1) {
        if (slot === "active") this.clearActiveFade();
        else this.clearOutgoingFade();
        onComplete?.();
      }
    }, FADE_STEP_MS);

    if (slot === "active") this.activeFadeTimer = timer;
    else this.outgoingFadeTimer = timer;
  }

  private createTrackAudio(track: ChapterMusicTrack): HTMLAudioElement {
    const audio = new Audio(track.src);
    audio.loop = true;
    audio.preload = "auto";
    audio.muted = this.state.isMuted;
    audio.volume = 0;

    const handleError = () => {
      this.emit({
        isPlaying: false,
        isTransitioning: false,
        error: `Audio "${track.title}" tidak dapat dimuat.`,
      });
    };

    audio.addEventListener("error", handleError);
    this.activeErrorHandler = handleError;
    return audio;
  }

  private stopOutgoingImmediately() {
    this.clearOutgoingFade();
    if (this.outgoingAudio) {
      this.disposeAudio(this.outgoingAudio);
      this.outgoingAudio = null;
    }
  }

  public async play(): Promise<void> {
    if (typeof window === "undefined") return;

    this.emit({ hasUserActivated: true, error: null });

    if (this.activeAudio && this.activeAudio.src.includes(this.state.currentTrack.src)) {
      try {
        this.activeAudio.muted = this.state.isMuted;
        await this.activeAudio.play();
        this.emit({ isPlaying: true, error: null });
        this.fadeVolume(this.activeAudio, this.activeAudio.volume, this.state.volume, FADE_IN_MS, "active");
        return;
      } catch {
        this.emit({
          isPlaying: false,
          error: "Browser menunda pemutaran audio. Klik Play sekali lagi.",
        });
        return;
      }
    }

    await this.startTrack(this.state.currentTrack, false);
  }

  public pause(): void {
    this.clearActiveFade();
    this.stopOutgoingImmediately();

    const audio = this.activeAudio;
    this.emit({ isPlaying: false, isTransitioning: false });

    if (!audio) return;
    if (audio.paused) return;

    this.fadeVolume(audio, audio.volume, 0, 220, "active", () => {
      try {
        audio.pause();
      } catch {
        // Ignore
      }
    });
  }

  public async togglePlay(): Promise<void> {
    if (this.state.isPlaying) {
      this.pause();
    } else {
      await this.play();
    }
  }

  public toggleMute(): void {
    const nextMuted = !this.state.isMuted;
    if (this.activeAudio) this.activeAudio.muted = nextMuted;
    if (this.outgoingAudio) this.outgoingAudio.muted = nextMuted;
    this.emit({ isMuted: nextMuted });
  }

  public setVolume(nextVolume: number): void {
    const clamped = Math.max(0, Math.min(1, nextVolume));
    this.clearActiveFade();

    const shouldUnmute = clamped > 0 && this.state.isMuted;
    const nextMuted = clamped === 0 ? true : shouldUnmute ? false : this.state.isMuted;

    if (this.activeAudio) {
      this.activeAudio.volume = clamped;
      this.activeAudio.muted = nextMuted;
    }

    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(VOLUME_STORAGE_KEY, String(clamped));
      } catch {
        // Ignore storage errors
      }
    }

    this.emit({ volume: clamped, isMuted: nextMuted });
  }

  /**
   * Synchronizes active chapter track.
   * - Same track key -> does NOT restart playback.
   * - Different track key -> updates metadata; crossfades ONLY if user has music playing.
   * - Never overrides Pause or Mute state.
   */
  public setChapter(musicKey: ChapterMusicKey, nextMusicKey?: ChapterMusicKey): void {
    const targetTrack = CHAPTER_MUSIC_MAP[musicKey] || CHAPTER_MUSIC_MAP.opening;

    // Preload next chapter gently ONLY after user has activated music
    if (nextMusicKey && nextMusicKey !== musicKey && this.state.hasUserActivated) {
      this.preloadTrack(CHAPTER_MUSIC_MAP[nextMusicKey]);
    }

    // Same chapter track -> keep playing without restarting!
    if (this.state.currentTrack.id === targetTrack.id) {
      return;
    }

    // If paused or not yet activated, only update track metadata & discard stale paused audio
    if (!this.state.isPlaying) {
      this.clearActiveFade();
      this.stopOutgoingImmediately();
      if (this.activeAudio) {
        this.disposeAudio(this.activeAudio, this.activeErrorHandler);
        this.activeAudio = null;
        this.activeErrorHandler = null;
      }
      this.emit({ currentTrack: targetTrack, error: null });
      return;
    }

    // Currently playing -> smooth fade-out old track & fade-in new track
    void this.startTrack(targetTrack, true);
  }

  private async startTrack(track: ChapterMusicTrack, crossfade: boolean): Promise<void> {
    if (typeof window === "undefined") return;

    this.clearActiveFade();
    this.stopOutgoingImmediately();

    const previousAudio = this.activeAudio;
    const previousErrorHandler = this.activeErrorHandler;
    this.activeAudio = null;
    this.activeErrorHandler = null;

    if (previousAudio && crossfade && !previousAudio.paused) {
      this.outgoingAudio = previousAudio;
      if (previousErrorHandler) {
        previousAudio.removeEventListener("error", previousErrorHandler);
      }
      this.fadeVolume(previousAudio, previousAudio.volume, 0, FADE_OUT_MS, "outgoing", () => {
        if (this.outgoingAudio === previousAudio) {
          this.disposeAudio(previousAudio);
          this.outgoingAudio = null;
        }
      });
    } else if (previousAudio) {
      this.disposeAudio(previousAudio, previousErrorHandler);
    }

    const nextAudio = this.createTrackAudio(track);
    this.activeAudio = nextAudio;
    this.emit({
      currentTrack: track,
      isTransitioning: crossfade,
      error: null,
    });

    try {
      await nextAudio.play();
      // Guard: if user paused or switched again while awaiting play()
      if (this.activeAudio !== nextAudio) {
        this.disposeAudio(nextAudio);
        return;
      }
      this.emit({ isPlaying: true, isTransitioning: false, error: null });
      this.fadeVolume(nextAudio, 0, this.state.volume, FADE_IN_MS, "active");
    } catch {
      if (this.activeAudio === nextAudio) {
        this.emit({
          isPlaying: false,
          isTransitioning: false,
          error: `Gagal memutar "${track.title}". Klik Play untuk mencoba lagi.`,
        });
      }
    }
  }

  private preloadTrack(track?: ChapterMusicTrack) {
    if (!track || typeof window === "undefined" || this.preloadedUrls.has(track.src)) {
      return;
    }
    this.preloadedUrls.add(track.src);
    try {
      if (this.preloadEl) {
        this.preloadEl.src = "";
      }
      const el = new Audio();
      el.preload = "metadata";
      el.src = track.src;
      this.preloadEl = el;
    } catch {
      // Non-critical optimization
    }
  }

  public destroy(): void {
    this.clearActiveFade();
    this.stopOutgoingImmediately();
    if (this.activeAudio) {
      this.disposeAudio(this.activeAudio, this.activeErrorHandler);
      this.activeAudio = null;
      this.activeErrorHandler = null;
    }
    if (this.preloadEl) {
      this.preloadEl.src = "";
      this.preloadEl = null;
    }
    this.emit({ isPlaying: false, isTransitioning: false });
  }
}

export const audioManager = new StorybookAudioManager();
