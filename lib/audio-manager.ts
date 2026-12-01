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

/**
 * Single Global Audio Manager with one persistent HTMLAudioElement.
 * - Calls `audio.play()` synchronously inside user gestures so Chrome ALWAYS outputs real sound.
 * - Never leaves `audio.volume` stuck at 0.
 * - Attempts automatic playback on load and falls back cleanly to first-interaction unlock
 *   if Chrome's autoplay policy defers audio prior to the first click/tap/key.
 * - Supports Pause/Resume (keeps exact timestamp) and Stop (resets to 0:00).
 * - Keeps music playing continuously across chapters when sharing the same audio file.
 */
class StorybookAudioManager {
  private audio: HTMLAudioElement | null = null;
  private currentSrc = "";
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
    volume: 0.7,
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
          if (Number.isFinite(parsed) && parsed > 0.05 && parsed <= 1) {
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

  private ensureAudio(src: string): HTMLAudioElement | null {
    if (typeof window === "undefined") return null;

    if (!this.audio) {
      const el = new Audio(src);
      el.loop = true;
      el.preload = "auto";
      el.volume = this.state.volume;
      el.muted = this.state.isMuted;

      el.addEventListener("playing", () => {
        this.emit({
          isPlaying: true,
          isPaused: false,
          isStopped: false,
          hasUserActivated: true,
          awaitingUnlock: false,
          error: null,
        });
      });

      el.addEventListener("error", () => {
        this.emit({
          isPlaying: false,
          isPaused: false,
          isStopped: true,
          error: `Audio "${this.state.currentTrack.title}" tidak dapat dimuat.`,
        });
      });

      this.audio = el;
      this.currentSrc = src;
      return el;
    }

    if (this.currentSrc !== src) {
      this.audio.src = src;
      this.currentSrc = src;
      this.audio.load();
    }

    return this.audio;
  }

  private handleFirstUserGesture = (event: Event) => {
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
    this.play();
  };

  private attachUnlockListeners() {
    if (typeof window === "undefined" || this.unlockListenerAttached) return;
    this.unlockListenerAttached = true;
    window.addEventListener("pointerdown", this.handleFirstUserGesture, { capture: true, passive: true });
    window.addEventListener("click", this.handleFirstUserGesture, { capture: true, passive: true });
    window.addEventListener("keydown", this.handleFirstUserGesture, { capture: true, passive: true });
  }

  private detachUnlockListeners() {
    if (typeof window === "undefined" || !this.unlockListenerAttached) return;
    this.unlockListenerAttached = false;
    window.removeEventListener("pointerdown", this.handleFirstUserGesture, { capture: true });
    window.removeEventListener("click", this.handleFirstUserGesture, { capture: true });
    window.removeEventListener("keydown", this.handleFirstUserGesture, { capture: true });
  }

  /**
   * Attempts automatic playback once on initial app mount.
   * If Chrome blocks unmuted autoplay before interaction, unlocks automatically on first click/tap/key.
   */
  public initAutoplay(): void {
    if (typeof window === "undefined" || this.autoplayInitialized || this.userExplicitlyStopped) {
      return;
    }
    this.autoplayInitialized = true;
    const el = this.ensureAudio(this.state.currentTrack.src);
    if (!el) return;

    el.volume = this.state.volume;
    el.muted = this.state.isMuted;

    const promise = el.play();
    if (promise !== undefined) {
      promise
        .then(() => {
          this.emit({
            isPlaying: true,
            isPaused: false,
            isStopped: false,
            hasUserActivated: true,
            awaitingUnlock: false,
            error: null,
          });
        })
        .catch(() => {
          if (!this.userExplicitlyStopped) {
            this.emit({
              isPlaying: false,
              isPaused: false,
              isStopped: true,
              awaitingUnlock: true,
              error: null,
            });
            this.attachUnlockListeners();
          }
        });
    }
  }

  /**
   * Starts or resumes playback SYNCHRONOUSLY inside user gesture so Chrome always plays with sound.
   */
  public play(): void {
    const el = this.ensureAudio(this.state.currentTrack.src);
    if (!el) return;

    this.userExplicitlyStopped = false;
    this.detachUnlockListeners();

    const effectiveVolume = this.state.volume > 0 ? this.state.volume : 0.7;
    el.volume = effectiveVolume;
    el.muted = false;

    const promise = el.play();
    if (promise !== undefined) {
      promise
        .then(() => {
          this.emit({
            isPlaying: true,
            isPaused: false,
            isStopped: false,
            isMuted: false,
            volume: effectiveVolume,
            hasUserActivated: true,
            awaitingUnlock: false,
            error: null,
          });
        })
        .catch(() => {
          this.emit({
            isPlaying: false,
            awaitingUnlock: true,
            error: null,
          });
          this.attachUnlockListeners();
        });
    }
  }

  /**
   * Pauses at current timestamp (can be resumed with Play/Resume).
   */
  public pause(): void {
    this.userExplicitlyStopped = true;
    this.detachUnlockListeners();

    if (this.audio && !this.audio.paused) {
      this.audio.pause();
    }

    this.emit({
      isPlaying: false,
      isPaused: Boolean(this.audio),
      isStopped: !this.audio,
      awaitingUnlock: false,
    });
  }

  /**
   * Completely stops playback and resets playback head to 0:00.
   */
  public stop(): void {
    this.userExplicitlyStopped = true;
    this.detachUnlockListeners();

    if (this.audio) {
      this.audio.pause();
      try {
        this.audio.currentTime = 0;
      } catch {
        // Ignore if metadata not yet loaded
      }
    }

    this.emit({
      isPlaying: false,
      isPaused: false,
      isStopped: true,
      awaitingUnlock: false,
      error: null,
    });
  }

  public togglePlay(): void {
    if (this.state.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  public toggleMute(): void {
    const nextMuted = !this.state.isMuted;
    if (this.audio) {
      this.audio.muted = nextMuted;
    }
    this.emit({ isMuted: nextMuted });
  }

  public setVolume(nextVolume: number): void {
    const clamped = Math.max(0, Math.min(1, nextVolume));
    const nextMuted = clamped === 0 ? true : false;

    if (this.audio) {
      this.audio.volume = clamped;
      this.audio.muted = nextMuted;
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
   * Updates active chapter indicator.
   * When chapters share the same MP3 file, playback continues seamlessly without any interruption!
   */
  public setChapter(musicKey: ChapterMusicKey, _nextMusicKey?: ChapterMusicKey): void {
    void _nextMusicKey;
    const targetTrack = CHAPTER_MUSIC_MAP[musicKey] || CHAPTER_MUSIC_MAP.opening;
    if (this.state.currentTrack.id === targetTrack.id) {
      return;
    }

    const sameFile = this.state.currentTrack.src === targetTrack.src;
    this.emit({ currentTrack: targetTrack, error: null });

    if (sameFile) {
      // Keep playing (or stay paused/stopped) seamlessly with zero interruption!
      return;
    }

    // If distinct track file is configured in the future:
    if (this.state.isPlaying) {
      const el = this.ensureAudio(targetTrack.src);
      if (el) {
        el.volume = this.state.volume;
        el.muted = this.state.isMuted;
        void el.play().catch(() => {
          this.emit({ isPlaying: false });
        });
      }
    }
  }

  public destroy(): void {
    this.detachUnlockListeners();
    if (this.audio) {
      this.audio.pause();
      this.audio.src = "";
      this.audio = null;
      this.currentSrc = "";
    }
    this.emit({ isPlaying: false, isPaused: false, isStopped: true });
  }
}

export const audioManager = new StorybookAudioManager();
