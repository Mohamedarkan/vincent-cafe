/**
 * 1930s Nostalgic Winter Jazz Phonograph Player
 * Streams the curated ~5-minute lightweight medley (/audio/vincent-winter-jazz.m4a, 2.8 MB, +faststart)
 * with preload="none" on boot (0 KB initial page weight) and smooth analog needle-drop volume fades.
 */
class NocturnalJazzEngine {
  constructor() {
    this.audio = null;
    this.isPlaying = false;
    this.fadeRaf = null;
    this.targetVolume = 0.85;
  }

  ensureAudio() {
    if (this.audio || typeof window === 'undefined') return this.audio;
    const el = new Audio('/audio/vincent-winter-jazz.m4a');
    el.loop = true;
    el.preload = 'none';
    el.volume = 0.02;
    this.audio = el;
    return el;
  }

  cancelFade() {
    if (this.fadeRaf) {
      cancelAnimationFrame(this.fadeRaf);
      this.fadeRaf = null;
    }
  }

  fadeVolume(from, to, durationMs, onComplete) {
    this.cancelFade();
    const audio = this.audio;
    if (!audio) return;

    const t0 = performance.now();
    audio.volume = Math.max(0, Math.min(1, from));

    const step = (now) => {
      const p = Math.min(1, (now - t0) / durationMs);
      const eased = 1 - Math.pow(1 - p, 2.2);
      audio.volume = Math.max(0, Math.min(1, from + (to - from) * eased));

      if (p < 1) {
        this.fadeRaf = requestAnimationFrame(step);
      } else {
        this.fadeRaf = null;
        if (onComplete) onComplete();
      }
    };

    this.fadeRaf = requestAnimationFrame(step);
  }

  async toggle() {
    const audio = this.ensureAudio();
    if (!audio) return false;

    if (this.isPlaying) {
      this.isPlaying = false;
      this.fadeVolume(audio.volume, 0, 360, () => {
        if (!this.isPlaying) {
          audio.pause();
        }
      });
      return false;
    }

    try {
      this.cancelFade();
      audio.volume = 0.03;
      await audio.play();
      this.isPlaying = true;
      this.fadeVolume(0.03, this.targetVolume, 680);
      return true;
    } catch {
      this.isPlaying = false;
      return false;
    }
  }
}

export const jazzEngine = new NocturnalJazzEngine();
