/**
 * Tiny Web-Audio sound engine. Generates short, gentle cues with oscillators so
 * the game needs no audio files and still runs fully offline. Every call is
 * guarded — audio is always optional and the game works perfectly with sound off.
 */

type Cue = 'click' | 'correct' | 'wrong' | 'reward' | 'achievement' | 'plant'

interface Note {
  freq: number
  duration: number
  type?: OscillatorType
  delay?: number
  gain?: number
}

const CUES: Record<Cue, Note[]> = {
  click: [{ freq: 420, duration: 0.06, type: 'triangle', gain: 0.05 }],
  correct: [
    { freq: 660, duration: 0.1, type: 'sine', gain: 0.07 },
    { freq: 880, duration: 0.12, type: 'sine', delay: 0.09, gain: 0.07 },
  ],
  wrong: [
    { freq: 200, duration: 0.16, type: 'sawtooth', gain: 0.04 },
    { freq: 150, duration: 0.18, type: 'sawtooth', delay: 0.1, gain: 0.04 },
  ],
  reward: [
    { freq: 523, duration: 0.1, type: 'triangle', gain: 0.06 },
    { freq: 659, duration: 0.1, type: 'triangle', delay: 0.08, gain: 0.06 },
    { freq: 784, duration: 0.14, type: 'triangle', delay: 0.16, gain: 0.06 },
  ],
  achievement: [
    { freq: 523, duration: 0.12, type: 'sine', gain: 0.07 },
    { freq: 659, duration: 0.12, type: 'sine', delay: 0.1, gain: 0.07 },
    { freq: 784, duration: 0.12, type: 'sine', delay: 0.2, gain: 0.07 },
    { freq: 1047, duration: 0.22, type: 'sine', delay: 0.3, gain: 0.08 },
  ],
  plant: [{ freq: 300, duration: 0.16, type: 'sine', gain: 0.06 }],
}

let ctx: AudioContext | null = null

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  try {
    if (!ctx) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctor) return null
      ctx = new Ctor()
    }
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch {
    return null
  }
}

/** Play a cue. Silently no-ops when sound is disabled or unsupported. */
export function playCue(cue: Cue, enabled: boolean): void {
  if (!enabled) return
  const audio = getContext()
  if (!audio) return
  const notes = CUES[cue]
  for (const note of notes) {
    try {
      const start = audio.currentTime + (note.delay ?? 0)
      const osc = audio.createOscillator()
      const gain = audio.createGain()
      osc.type = note.type ?? 'sine'
      osc.frequency.setValueAtTime(note.freq, start)
      const peak = note.gain ?? 0.06
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(peak, start + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + note.duration)
      osc.connect(gain)
      gain.connect(audio.destination)
      osc.start(start)
      osc.stop(start + note.duration + 0.02)
    } catch {
      /* ignore individual note failures */
    }
  }
}
