import React, { useEffect, useRef, useState } from "react";
import { playCelebration, playGentleChime, playTone } from "../../../utils/audio.js";
import { SpeakerIcon } from "../../ui/Icons.jsx";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildRoundFromTarget(items, target, getKey, optionCount = 3) {
  const targetKey = getKey(target);
  const distractors = shuffle(items.filter((it) => getKey(it) !== targetKey)).slice(
    0,
    Math.max(0, Math.min(optionCount - 1, items.length - 1))
  );
  return {
    target,
    options: shuffle([target, ...distractors])
  };
}

/**
 * Reusable gentle 3-choice toddler discovery game with a non-repeating shuffle bag.
 */
export default function FindMatchGame({
  items,
  resetToken,
  soundEnabled,
  onSpeak,
  getKey,
  getPromptText,
  getSpokenPrompt,
  getSuccessSpeech,
  renderPromptVisual,
  renderOption
}) {
  const bagRef = useRef([]);
  const lastTargetKeyRef = useRef(null);

  const drawNextRound = () => {
    if (!items.length) return { target: null, options: [] };
    if (bagRef.current.length === 0) {
      let fresh = shuffle(items);
      if (fresh.length > 1 && getKey(fresh[0]) === lastTargetKeyRef.current) {
        [fresh[0], fresh[fresh.length - 1]] = [fresh[fresh.length - 1], fresh[0]];
      }
      bagRef.current = fresh;
    }
    const target = bagRef.current.shift();
    lastTargetKeyRef.current = getKey(target);
    return buildRoundFromTarget(items, target, getKey, 3);
  };

  const [round, setRound] = useState(() => drawNextRound());
  const [solved, setSolved] = useState(false);
  const [wiggleKey, setWiggleKey] = useState(null);

  const itemsSignature = items.map((entry) => getKey(entry)).join("|");

  const startNewRound = (shouldAnnounce = false) => {
    const next = drawNextRound();
    setRound(next);
    setSolved(false);
    setWiggleKey(null);
    if (shouldAnnounce && next.target) {
      playGentleChime(soundEnabled);
      onSpeak(getSpokenPrompt(next.target), getPromptText(next.target));
    }
  };

  useEffect(() => {
    bagRef.current = [];
    lastTargetKeyRef.current = null;
    startNewRound(false);
  }, [itemsSignature, resetToken]);

  if (!round.target) return null;

  const handleOptionClick = (opt) => {
    if (solved) return;
    const isCorrect = getKey(opt) === getKey(round.target);
    if (isCorrect) {
      setSolved(true);
      playCelebration(soundEnabled);
      onSpeak(getSuccessSpeech(opt), "Yay! You found it!");
    } else {
      setWiggleKey(`${getKey(opt)}-${Date.now()}`);
      playTone(soundEnabled, 392, 0.14, 0, 0.07);
      onSpeak(`Try again! ${getSpokenPrompt(round.target)}`, "Try another one!");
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
            onSpeak(getSpokenPrompt(round.target), getPromptText(round.target));
          }}
        >
          <SpeakerIcon className="btn-icon" />
          <span>{getPromptText(round.target)}</span>
        </button>

        {renderPromptVisual && (
          <div className="game-prompt-visual">{renderPromptVisual(round.target)}</div>
        )}
      </div>

      <div className="quiz-options-grid">
        {round.options.map((opt) => {
          const key = getKey(opt);
          const isTarget = key === getKey(round.target);
          const isWiggling = wiggleKey && wiggleKey.startsWith(`${key}-`);
          return (
            <button
              key={key}
              type="button"
              className={`quiz-option-card${solved && isTarget ? " quiz-correct pop-animate" : ""}${isWiggling ? " quiz-wiggle" : ""}`}
              style={{
                background: opt.bg || "#FFFFFF",
                borderColor: solved && isTarget ? "#3E9C67" : `${opt.color || "#CBD5E1"}55`
              }}
              onClick={() => handleOptionClick(opt)}
            >
              {renderOption(opt, solved && isTarget)}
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
          Next One
        </button>
      )}
    </div>
  );
}
