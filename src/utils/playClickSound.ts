// A short, synthesized click sound — no audio file needed. Uses the Web
// Audio API directly so there's nothing to load or host. Kept very brief
// and quiet (a soft "tick", not a loud beep) since this fires on every
// button press and should never feel intrusive.
let audioContext: AudioContext | null = null;

export function playClickSound() {
  try {
    if (!audioContext) {
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioContext;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(880, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.04);

    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.06);

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.06);
  } catch {
    // Audio isn't available in every environment — fail silently rather
    // than break the click.
  }
}
