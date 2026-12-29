/**
 * Natural SpeechSynthesis, gentle Web Audio chimes, and calm background music
 * for edu-help. Works gracefully offline and when audio is muted or unavailable.
 */

export const PENTATONIC = [
  523.25, 587.33, 659.25, 783.99, 880.0,
  1046.5, 1174.66, 1318.5, 1567.98, 1760.0
];

export const isSpeechSupported =
  typeof window !== "undefined" &&
  "speechSynthesis" in window &&
  typeof window.SpeechSynthesisUtterance !== "undefined";

const ROBOTIC_VOICE_RE =
  /zarvox|trinoids|bells|boing|bubbles|cellos|albert|bad news|bahh|deranged|good news|hysterical|jester|organ|superstar|whisper|wobble|fred|junior|ralph|kathy|grandma|grandpa|eddy|flo|rocko|sandy|shelley|reed|espeak/i;

let audioCtx = null;
let preferredVoice = null;
let userVoiceName = "";
let masterVolume = 0.85;
let voiceListeners = new Set();

// Background music engine state
let musicEnabled = false;
let musicVolume = 0.24;
let musicGainNode = null;
let musicFilterNode = null;
let musicTimerId = null;
let musicStep = 0;
let isDucking = false;

// Gentle, lullaby-like C-major pentatonic music-box loop (16 beats)
const MELODY_SEQ = [
  { note: 523.25, bass: 261.63 }, // C5 + C4
  { note: 659.25, bass: null },   // E5
  { note: 783.99, bass: null },   // G5
  { note: 659.25, bass: null },   // E5
  { note: 587.33, bass: 196.0 },  // D5 + G3
  { note: 659.25, bass: null },   // E5
  { note: 523.25, bass: null },   // C5
  { note: null,   bass: null },   // rest
  { note: 698.46, bass: 174.61 }, // F5 + F3
  { note: 659.25, bass: null },   // E5
  { note: 587.33, bass: null },   // D5
  { note: 523.25, bass: null },   // C5
  { note: 587.33, bass: 196.0 },  // D5 + G3
  { note: 659.25, bass: null },   // E5
  { note: 523.25, bass: 261.63 }, // C5 + C4
  { note: null,   bass: null }    // rest
];

function getAudioContext() {
  if (!audioCtx && typeof window !== "undefined") {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function ensureMusicBus(ctx) {
  if (!musicFilterNode) {
    musicFilterNode = ctx.createBiquadFilter();
    musicFilterNode.type = "lowpass";
    musicFilterNode.frequency.setValueAtTime(1450, ctx.currentTime);
    musicFilterNode.Q.setValueAtTime(0.6, ctx.currentTime);
  }
  if (!musicGainNode) {
    musicGainNode = ctx.createGain();
    musicGainNode.gain.setValueAtTime(getTargetMusicGain(), ctx.currentTime);
    musicFilterNode.connect(musicGainNode);
    musicGainNode.connect(ctx.destination);
  }
  return { filter: musicFilterNode, gain: musicGainNode };
}

function getTargetMusicGain() {
  if (!musicEnabled) return 0.0001;
  const duckFactor = isDucking ? 0.35 : 1;
  return Math.max(0.0001, musicVolume * 0.28 * duckFactor);
}

function updateMusicGainSmooth() {
  if (!audioCtx || !musicGainNode) return;
  try {
    musicGainNode.gain.setTargetAtTime(getTargetMusicGain(), audioCtx.currentTime, 0.14);
  } catch (_) {}
}

function playMusicBoxNote(ctx, bus, freq, duration, peakGain, isBass = false) {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = isBass ? "sine" : "triangle";
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + (isBass ? 0.06 : 0.025));
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(bus.filter);

  osc.start(now);
  osc.stop(now + duration + 0.04);
}

function tickMusic() {
  if (!musicEnabled) return;
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") return;

  const bus = ensureMusicBus(ctx);
  const step = MELODY_SEQ[musicStep % MELODY_SEQ.length];
  musicStep = (musicStep + 1) % MELODY_SEQ.length;

  if (step.note) {
    playMusicBoxNote(ctx, bus, step.note, 0.72, 0.22, false);
  }
  if (step.bass) {
    playMusicBoxNote(ctx, bus, step.bass, 1.45, 0.14, true);
  }
}

export function startBackgroundMusic() {
  musicEnabled = true;
  const ctx = getAudioContext();
  if (ctx) {
    ensureMusicBus(ctx);
    updateMusicGainSmooth();
  }
  if (!musicTimerId) {
    tickMusic();
    musicTimerId = window.setInterval(tickMusic, 640);
  }
}

export function stopBackgroundMusic() {
  musicEnabled = false;
  updateMusicGainSmooth();
  if (musicTimerId) {
    window.clearInterval(musicTimerId);
    musicTimerId = null;
  }
}

export function setMusicVolume(vol) {
  musicVolume = Math.max(0, Math.min(1, Number(vol) || 0));
  updateMusicGainSmooth();
}

export function setMasterVolume(vol) {
  masterVolume = Math.max(0, Math.min(1, Number(vol) || 0));
}

export function unlockAudio() {
  const ctx = getAudioContext();
  if (ctx && ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  if (musicEnabled && !musicTimerId) {
    startBackgroundMusic();
  }
}

/**
 * Rank English voices so natural/neural/enhanced voices always beat robotic ones.
 */
function scoreVoice(voice) {
  const name = voice.name || "";
  const lang = (voice.lang || "").toLowerCase();
  if (!lang.startsWith("en")) return -100;
  if (ROBOTIC_VOICE_RE.test(name)) return -50;

  let score = 10;
  if (/natural|neural|online \(natural\)/i.test(name)) score += 90;
  if (/premium|enhanced|siri/i.test(name)) score += 75;
  if (/google us english|google uk english female/i.test(name)) score += 65;
  if (/aria|jenny|ana|emma|ava|zoe|allison|serena|samantha|karen|moira|tessa|nicky/i.test(name)) {
    score += 40;
  }
  if (lang === "en-us" || lang === "en-gb" || lang === "en-au" || lang === "en-in") {
    score += 12;
  }
  // Prefer cloud/neural high-quality voices if tagged Natural/Google, otherwise local Enhanced
  if (!voice.localService && /google|natural|neural|microsoft/i.test(name)) {
    score += 15;
  }
  return score;
}

export function getAvailableVoices() {
  if (!isSpeechSupported) return [];
  try {
    const voices = window.speechSynthesis.getVoices() || [];
    return voices
      .filter((v) => v.lang && v.lang.toLowerCase().startsWith("en") && !ROBOTIC_VOICE_RE.test(v.name || ""))
      .sort((a, b) => scoreVoice(b) - scoreVoice(a));
  } catch (_) {
    return [];
  }
}

function pickVoice() {
  if (!isSpeechSupported) return;
  try {
    const ranked = getAvailableVoices();
    if (userVoiceName) {
      const exact = ranked.find((v) => v.name === userVoiceName);
      if (exact) {
        preferredVoice = exact;
        notifyVoiceListeners();
        return;
      }
    }
    preferredVoice = ranked[0] || null;
    notifyVoiceListeners();
  } catch (_) {
    preferredVoice = null;
  }
}

function notifyVoiceListeners() {
  const list = getAvailableVoices();
  voiceListeners.forEach((cb) => {
    try {
      cb(list, preferredVoice ? preferredVoice.name : "");
    } catch (_) {}
  });
}

export function subscribeVoices(cb) {
  voiceListeners.add(cb);
  pickVoice();
  return () => voiceListeners.delete(cb);
}

export function setPreferredVoiceName(name) {
  userVoiceName = name || "";
  pickVoice();
}

export function getSelectedVoiceName() {
  return preferredVoice ? preferredVoice.name : "";
}

if (isSpeechSupported) {
  pickVoice();
  if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
    window.speechSynthesis.onvoiceschanged = pickVoice;
  }
}

export function playTone(soundEnabled, freq, duration = 0.18, startOffset = 0, gainPeak = 0.12) {
  if (!soundEnabled || masterVolume <= 0.01) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const scaledPeak = Math.max(0.001, gainPeak * masterVolume);
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(scaledPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch (_) {
    // Audio is optional; fail silently.
  }
}

export function playGentleChime(soundEnabled) {
  playTone(soundEnabled, 523.25, 0.16, 0, 0.1);
  playTone(soundEnabled, 659.25, 0.22, 0.08, 0.1);
}

export function playCelebration(soundEnabled) {
  playTone(soundEnabled, 523.25, 0.15, 0, 0.09);
  playTone(soundEnabled, 659.25, 0.15, 0.09, 0.09);
  playTone(soundEnabled, 783.99, 0.18, 0.18, 0.1);
  playTone(soundEnabled, 1046.5, 0.28, 0.27, 0.11);
}

export function cancelSpeech() {
  if (!isSpeechSupported) return;
  isDucking = false;
  updateMusicGainSmooth();
  try {
    window.speechSynthesis.cancel();
  } catch (_) {}
}

export function speakText(soundEnabled, text) {
  if (!soundEnabled || !isSpeechSupported || masterVolume <= 0.01) return;
  try {
    if (!preferredVoice) pickVoice();
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = preferredVoice?.lang || "en-US";
    // Keep rate & pitch close to 1.0 so natural/neural voices don't sound robotic
    utter.rate = 0.96;
    utter.pitch = 1.0;
    utter.volume = Math.max(0, Math.min(1, masterVolume));
    if (preferredVoice) {
      utter.voice = preferredVoice;
    }

    utter.onstart = () => {
      isDucking = true;
      updateMusicGainSmooth();
    };
    const restoreMusic = () => {
      isDucking = false;
      updateMusicGainSmooth();
    };
    utter.onend = restoreMusic;
    utter.onerror = restoreMusic;

    window.speechSynthesis.speak(utter);
  } catch (_) {
    isDucking = false;
    updateMusicGainSmooth();
  }
}
