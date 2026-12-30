import React, { useEffect, useState } from "react";
import { playCelebration, playTone } from "../../utils/audio.js";

const XYLOPHONE_BARS = [
  { id: "C4", note: "Do", letter: "C", freq: 261.63, color: "#E65F5C", heightPct: 100 },
  { id: "D4", note: "Re", letter: "D", freq: 293.66, color: "#F28C28", heightPct: 93 },
  { id: "E4", note: "Mi", letter: "E", freq: 329.63, color: "#F2C94C", heightPct: 86 },
  { id: "F4", note: "Fa", letter: "F", freq: 349.23, color: "#4CAF6A", heightPct: 79 },
  { id: "G4", note: "Sol", letter: "G", freq: 392.0, color: "#2FA4C7", heightPct: 72 },
  { id: "A4", note: "La", letter: "A", freq: 440.0, color: "#3B82C4", heightPct: 65 },
  { id: "B4", note: "Ti", letter: "B", freq: 493.88, color: "#8B5CF6", heightPct: 58 },
  { id: "C5", note: "Do", letter: "C", freq: 523.25, color: "#EC6B99", heightPct: 52 }
];

const SONGS = [
  { id: "free", label: "Free Play", notes: [] },
  {
    id: "twinkle",
    label: "Twinkle Star",
    notes: [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0]
  },
  {
    id: "mary",
    label: "Little Lamb",
    notes: [2, 1, 0, 1, 2, 2, 2, 1, 1, 1, 2, 4, 4]
  }
];

/**
 * My First Xylophone: 8 colorful musical bars synthesized offline via Web Audio,
 * with Free Play and optional Follow-the-Star nursery melodies.
 */
export default function XylophoneView({ resetToken, soundEnabled, onSpeak }) {
  const [songId, setSongId] = useState("free");
  const [songStep, setSongStep] = useState(0);
  const [activeBar, setActiveBar] = useState(null);

  const currentSong = SONGS.find((s) => s.id === songId) || SONGS[0];
  const expectedBarIdx =
    currentSong.notes.length > 0 ? currentSong.notes[songStep % currentSong.notes.length] : null;

  useEffect(() => {
    setSongStep(0);
    setActiveBar(null);
  }, [songId, resetToken]);

  const strikeBar = (idx) => {
    const bar = XYLOPHONE_BARS[idx];
    if (!bar) return;

    // Warm xylophone-like chime (fundamental + gentle octave overtone)
    playTone(soundEnabled, bar.freq, 0.42, 0, 0.16);
    playTone(soundEnabled, bar.freq * 2, 0.18, 0, 0.04);

    setActiveBar(`${idx}-${Date.now()}`);
    window.setTimeout(() => {
      setActiveBar((prev) => (prev && prev.startsWith(`${idx}-`) ? null : prev));
    }, 260);

    if (expectedBarIdx !== null && idx === expectedBarIdx) {
      const nextStep = songStep + 1;
      if (nextStep >= currentSong.notes.length) {
        setSongStep(0);
        window.setTimeout(() => {
          playCelebration(soundEnabled);
          onSpeak(`Bravo! You played ${currentSong.label}!`, `Bravo! ${currentSong.label}!`);
        }, 280);
      } else {
        setSongStep(nextStep);
      }
    }
  };

  return (
    <section id="view-xylophone" className="view view-xylophone active" aria-label="My First Xylophone">
      <div className="match-theme-bar" role="tablist" aria-label="Xylophone mode">
        {SONGS.map((song) => (
          <button
            key={song.id}
            type="button"
            role="tab"
            aria-selected={songId === song.id}
            className={`mode-pill${songId === song.id ? " active" : ""}`}
            onClick={() => setSongId(song.id)}
          >
            {song.label}
          </button>
        ))}
      </div>

      <p className="xylo-subtitle">
        {expectedBarIdx !== null
          ? "Tap the glowing ★ bar to play the song!"
          : "Tap any colorful bar to make music!"}
      </p>

      <div className="xylo-stage">
        <div className="xylo-rail-top" aria-hidden="true" />
        <div className="xylo-rail-bottom" aria-hidden="true" />

        <div className="xylo-bars">
          {XYLOPHONE_BARS.map((bar, idx) => {
            const isPressed = activeBar && activeBar.startsWith(`${idx}-`);
            const isTarget = expectedBarIdx === idx;
            return (
              <button
                key={bar.id}
                type="button"
                className={`xylo-bar${isPressed ? " is-struck" : ""}${isTarget ? " is-guided" : ""}`}
                style={{
                  background: bar.color,
                  height: `${bar.heightPct}%`
                }}
                aria-label={`${bar.letter} note (${bar.note})`}
                onPointerDown={(e) => {
                  e.preventDefault();
                  strikeBar(idx);
                }}
              >
                <span className="xylo-screw" aria-hidden="true" />
                {isTarget && <span className="xylo-star" aria-hidden="true">★</span>}
                <span className="xylo-bar-letter">{bar.letter}</span>
                <span className="xylo-bar-note">{bar.note}</span>
                <span className="xylo-screw" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
