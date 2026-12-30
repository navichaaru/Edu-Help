import React, { useEffect, useRef, useState } from "react";
import { playCelebration, playGentleChime, playTone } from "../../../utils/audio.js";
import { SpeakerIcon } from "../../ui/Icons.jsx";
import { PictureArt } from "../../ui/Illustration.jsx";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Shadow Match game: shows a dark silhouette of a target item and lets toddlers pick the matching picture.
 * Uses a non-repeating shuffle bag so every item is played before any repeats.
 */
export default function ShadowMatchGame({ items, resetToken, soundEnabled, onSpeak }) {
  const bagRef = useRef([]);
  const lastIdRef = useRef(null);

  const drawNextRound = () => {
    if (!items.length) return { target: null, options: [] };
    if (bagRef.current.length === 0) {
      const fresh = shuffle(items);
      if (fresh.length > 1 && fresh[0].id === lastIdRef.current) {
        [fresh[0], fresh[fresh.length - 1]] = [fresh[fresh.length - 1], fresh[0]];
      }
      bagRef.current = fresh;
    }
    const target = bagRef.current.shift();
    lastIdRef.current = target.id;
    const distractors = shuffle(items.filter((it) => it.id !== target.id)).slice(0, 2);
    return { target, options: shuffle([target, ...distractors]) };
  };

  const [round, setRound] = useState(() => drawNextRound());
  const [solved, setSolved] = useState(false);
  const [wiggleKey, setWiggleKey] = useState(null);

  const itemsSignature = items.map((it) => it.id).join("|");

  const startNewRound = (announce = false) => {
    const next = drawNextRound();
    setRound(next);
    setSolved(false);
    setWiggleKey(null);
    if (announce && next.target) {
      playGentleChime(soundEnabled);
      onSpeak("Whose shadow is this? Tap the matching picture!", "Whose shadow is this?");
    }
  };

  useEffect(() => {
    bagRef.current = [];
    lastIdRef.current = null;
    startNewRound(false);
  }, [itemsSignature, resetToken]);

  if (!round.target) return null;

  const handleOptionClick = (opt) => {
    if (solved) return;
    if (opt.id === round.target.id) {
      setSolved(true);
      playCelebration(soundEnabled);
      onSpeak(`Yay! That is the ${opt.name}'s shadow!`, `Yay! ${opt.name}!`);
    } else {
      setWiggleKey(`${opt.id}-${Date.now()}`);
      playTone(soundEnabled, 392, 0.14, 0, 0.07);
      onSpeak("Look closely at the shadow and try another one!", "Try another one!");
    }
  };

  return (
    <div className="game-board">
      <div className="game-header">
        <button
          type="button"
          className="game-prompt-btn"
          onClick={() => {
            playGentleChime(soundEnabled);
            onSpeak("Whose shadow is this? Tap the matching picture!", "Whose shadow is this?");
          }}
        >
          <SpeakerIcon className="btn-icon" />
          <span>Whose shadow is this?</span>
        </button>

        <div className={`shadow-stage${solved ? " revealed pop-animate" : ""}`}>
          <div className={`shadow-art${solved ? " shadow-revealed" : " shadow-silhouette"}`}>
            <PictureArt picture={round.target.picture} icon={round.target.icon} size="md" />
          </div>
        </div>
      </div>

      <div className="quiz-options-grid">
        {round.options.map((opt) => {
          const isTarget = opt.id === round.target.id;
          const isWiggling = wiggleKey && wiggleKey.startsWith(`${opt.id}-`);
          return (
            <button
              key={opt.id}
              type="button"
              className={`quiz-option-card${solved && isTarget ? " quiz-correct pop-animate" : ""}${isWiggling ? " quiz-wiggle" : ""}`}
              style={{
                background: opt.bg || "#FFFFFF",
                borderColor: solved && isTarget ? "#3E9C67" : `${opt.color || "#CBD5E1"}55`
              }}
              onClick={() => handleOptionClick(opt)}
            >
              <div className="quiz-art">
                <PictureArt picture={opt.picture} icon={opt.icon} size="md" />
              </div>
              <span className="quiz-label">{opt.name}</span>
            </button>
          );
        })}
      </div>

      {solved && (
        <button
          type="button"
          className="play-again-btn pop-animate"
          onClick={() => startNewRound(true)}
        >
          Next Shadow
        </button>
      )}
    </div>
  );
}
