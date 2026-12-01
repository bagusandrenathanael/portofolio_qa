import { CHAPTER_MUSIC_MAP, type ChapterMusicKey, type ChapterMusicTrack } from "@/data/music";

export interface AudioManagerState {
  currentTrack: ChapterMusicTrack;
  isPlaying: boolean;
  isPaused: boolean;
  isStopped: boolean;
  isMuted: boolean;
  volume: number;
  awaitingUnlock: boolean;
  hasUserActivated: boolean;
  isTransitioning: boolean;
  error: string | null;
}

type Listener = () => void;

const VOLUME_STORAGE_KEY = "storybook-bgm-volume";
const FADE_OUT_MS = 380;
const FADE_IN_MS = 480;
const FADE_STEP_MS = 30;

/**
 * Single Global Audio Manager for Chapter-Based Background Music.
 * - Attempts automatic playback on initial page load.
 * - If browser autoplay policy defers unmuted audio until first gesture, attaches a clean
 *   one-time first-interaction unlock listener so the very first click/tap/key starts audio.
 * - Supports Pause/Resume (keeps currentTime) AND Stop (resets to 0:00).
 * - Strictly respects Pause, Stop, and Mute across all chapter switches.
 * - Crossfades smoothly between chapters with zero simultaneous tracks.
 */
class StorybookAudioManager {
  private activeAudio: HTMLAudioElement | null = null;
  private outgoingAudio: HTMLAudioElement | null = null;
  private preloadedUrls = new Set<string>();
  private preloadEl: HTMLAudioElement | null = null;

  private activeFadeTimer: number | null = null;
  private outgoingFadeTimer: number | null = null;
  private activeErrorHandler: (() => void) | null = null;

  private unlockListenerAttached = false;
  private autoplayInitialized = false;
  private userExplicitlyStopped = false;

  private listeners = new Set<Listener>();
  private state: AudioManagerState = {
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

  private handleFirstUserGesture = (event: Event) => {
    // Do not auto-unlock if the user explicitly clicked Pause/Stop
    if (this.userExplicitlyStopped) {
      this.detachUnlockListeners();
      return;
    }
    const target = event.target as Element | null;
    if (target?.closest('[data-testid="bgm-stop-btn"], [data-testid="bgm-play-btn"]')) {
      this.detachUnlockListeners();
      return;
    }
    this.detachUnlockListeners();
    void this.play();
  };

  private attachUnlockListeners() {
    if (typeof window === "undefined" || this.unlockListenerAttached) return;
    this.unlockListenerAttached = true;
    window.addEventListener("pointerdown", this.handleFirstUserGesture, { capture: true, passive: true });
    window.addEventListener("keydown", this.handleFirstUserGesture, { capture: true, passive: true });
  }

  private detachUnlockListeners() {
    if (typeof window === "undefined" || !this.unlockListenerAttached) return;
    this.unlockListenerAttached = false;
    window.removeEventListener("pointerdown", this.handleFirstUserGesture, { capture: true });
    window.removeEventListener("keydown", this.handleFirstUserGesture, { capture: true });
  }

  /**
   * Attempts automatic playback once on initial app mount.
   * Falls back seamlessly to first-interaction auto-unlock if the browser blocks autoplay.
   */
  public initAutoplay(): void {
    if (typeof window === "undefined" || this.autoplayInitialized || this.userExplicitlyStopped) {
      return;
    }
    this.autoplayInitialized = true;
    void this.startTrack(this.state.currentTrack, false, true);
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
        isPaused: false,
        isStopped: true,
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

  /**
   * Starts or resumes playback cleanly.
   */
  public async play(): Promise<void> {
    if (typeof window === "undefined") return;

    this.userExplicitlyStopped = false;
    this.detachUnlockListeners();
    this.emit({ hasUserActivated: true, awaitingUnlock: false, error: null });

    // Resume existing paused track from the exact position if same chapter track
    if (
      this.activeAudio &&
      !this.state.isStopped &&
      this.activeAudio.src.includes(this.state.currentTrack.src)
    ) {
      try {
        this.activeAudio.muted = this.state.isMuted;
        await this.activeAudio.play();
        this.emit({
          isPlaying: true,
          isPaused: false,
          isStopped: false,
          awaitingUnlock: false,
          error: null,
        });
        this.fadeVolume(
          this.activeAudio,
          this.activeAudio.volume,
          this.state.volume,
          FADE_IN_MS,
          "active",
        );
        return;
      } catch {
        this.emit({
          isPlaying: false,
          awaitingUnlock: true,
          error: null,
        });
        this.attachUnlockListeners();
        return;
      }
    }

    await this.startTrack(this.state.currentTrack, false, false);
  }

  /**
   * Pauses playback at current position (can be resumed with Play/Resume).
   */
  public pause(): void {
    this.userExplicitlyStopped = true;
    this.detachUnlockListeners();
    this.clearActiveFade();
    this.stopOutgoingImmediately();

    const audio = this.activeAudio;
    this.emit({
      isPlaying: false,
      isPaused: Boolean(audio),
      isStopped: !audio,
      awaitingUnlock: false,
      isTransitioning: false,
    });

    if (!audio || audio.paused) return;

    this.fadeVolume(audio, audio.volume, 0, 200, "active", () => {
      try {
        audio.pause();
      } catch {
        // Ignore
      }
    });
  }

  /**
   * Completely stops playback and resets playback head to 0:00.
   */
  public stop(): void {
    this.userExplicitlyStopped = true;
    this.detachUnlockListeners();
    this.clearActiveFade();
    this.stopOutgoingImmediately();

    const audio = this.activeAudio;
    if (audio) {
      try {
        audio.pause();
        audio.currentTime = 0;
        audio.volume = 0;
      } catch {
        // Ignore
      }
    }

    this.emit({
      isPlaying: false,
      isPaused: false,
      isStopped: true,
      awaitingUnlock: false,
      isTransitioning: false,
      error: null,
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
   * - Different track key -> updates metadata; crossfades ONLY if currently playing.
   * - Never overrides Pause, Stop, or Mute state.
   */
  public setChapter(musicKey: ChapterMusicKey, nextMusicKey?: ChapterMusicKey): void {
    const targetTrack = CHAPTER_MUSIC_MAP[musicKey] || CHAPTER_MUSIC_MAP.opening;

    if (nextMusicKey && nextMusicKey !== musicKey && this.state.hasUserActivated) {
      this.preloadTrack(CHAPTER_MUSIC_MAP[nextMusicKey]);
    }

    if (this.state.currentTrack.id === targetTrack.id) {
      return;
    }

    if (!this.state.isPlaying) {
      this.clearActiveFade();
      this.stopOutgoingImmediately();
      if (this.activeAudio) {
        this.disposeAudio(this.activeAudio, this.activeErrorHandler);
        this.activeAudio = null;
        this.activeErrorHandler = null;
      }
      this.emit({
        currentTrack: targetTrack,
        isPaused: false,
        isStopped: true,
        error: null,
      });
      return;
    }

    void this.startTrack(targetTrack, true, false);
  }

  private async startTrack(
    track: ChapterMusicTrack,
    crossfade: boolean,
    isAutoAttempt: boolean,
  ): Promise<void> {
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
      if (this.activeAudio !== nextAudio) {
        this.disposeAudio(nextAudio);
        return;
      }
      this.emit({
        isPlaying: true,
        isPaused: false,
        isStopped: false,
        hasUserActivated: true,
        awaitingUnlock: false,
        isTransitioning: false,
        error: null,
      });
      this.fadeVolume(nextAudio, 0, this.state.volume, FADE_IN_MS, "active");
    } catch {
      if (this.activeAudio === nextAudio) {
        if (isAutoAttempt && !this.userExplicitlyStopped) {
          // Browser autoplay policy blocked unmuted audio before first gesture -> unlock automatically on first click/tap/key!
          this.emit({
            isPlaying: false,
            isPaused: false,
            isStopped: true,
            awaitingUnlock: true,
            isTransitioning: false,
            error: null,
          });
          this.attachUnlockListeners();
        } else {
          this.emit({
            isPlaying: false,
            isTransitioning: false,
            error: `Gagal memutar "${track.title}". Klik Play untuk mencoba lagi.`,
          });
        }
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
    this.detachUnlockListeners();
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
    this.emit({ isPlaying: false, isPaused: false, isStopped: true, isTransitioning: false });
  }
}

export const audioManager = new StorybookAudioManager();
