/**
 * 汉字宝贝 — Audio Engine
 * Uses Web Speech API for Chinese pronunciation.
 * Sound effects for rewards and interactions.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) audioCtx = new AudioContext();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

/**
 * Speak a Chinese character/word using the browser's speech synthesis.
 * Uses zh-CN voice, slow rate for children.
 */
export function speakChinese(text: string, rate: number = 0.8): Promise<void> {
  return new Promise((resolve) => {
    if (!("speechSynthesis" in window)) {
      resolve();
      return;
    }
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "zh-CN";
    utter.rate = rate;
    utter.pitch = 1.1; // slightly higher pitch for kids
    utter.volume = 1;

    // Try to find a Chinese voice
    const voices = window.speechSynthesis.getVoices();
    const zhVoice = voices.find(
      (v) => v.lang.startsWith("zh") && v.name.includes("Tingting"),
    ) ?? voices.find((v) => v.lang.startsWith("zh-CN"));
    if (zhVoice) utter.voice = zhVoice;

    utter.onend = () => resolve();
    utter.onerror = () => resolve();
    window.speechSynthesis.speak(utter);
  });
}

/** Play a short reward sound (ascending tone) */
export function playRewardSound(): void {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = "sine";
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(523, now);       // C5
    osc.frequency.setValueAtTime(659, now + 0.1);  // E5
    osc.frequency.setValueAtTime(784, now + 0.2);  // G5
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
    osc.start(now);
    osc.stop(now + 0.4);
  } catch { /* audio not available */ }
}

/** Play a gentle "pop" sound for taps */
export function playTapSound(): void {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  } catch { /* audio not available */ }
}

/** Play star collection sound */
export function playStarSound(): void {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    [1047, 1319, 1568].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.15, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.08 + 0.15);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.15);
    });
  } catch { /* audio not available */ }
}

/** Initialize voices (must call on user gesture for iOS) */
export function initAudio(): void {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
  }
  try {
    getAudioContext();
  } catch { /* ok */ }
}
