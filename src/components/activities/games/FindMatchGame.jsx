import React, { useEffect, useState } from "react";
import { playCelebration, playGentleChime, playTone } from "../../../utils/audio.js";
import { SpeakerIcon } from "../../ui/Icons.jsx";

function pickQuizRound(items, optionCount = 3) {
  const pool = [...items].sort(() => Math.random() - 0.5).slice(0, Math.min(optionCount, items.length));
  const target = pool[Math.floor(Math.random() * pool.length)];
  return { options: pool, target };
}

/**
 * Reusable gentle 3-choice toddler discovery game for Letters, Numbers, and Categories.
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
  const [round, setRound] = useState(() => pickQuizRound(items));
  const [solved, setSolved] = useState(false);
  const [wiggleKey, setWiggleKey] = useState(null);

  const itemsSignature = items.map((entry) => getKey(entry)).join("|");

  const startNewRound = (shouldAnnounce = false) => {
    const next = pickQuizRound(items);
    setRound(next);
    setSolved(false);
    setWiggleKey(null);
    if (shouldAnnounce) {
      playGentleChime(soundEnabled);
      onSpeak(getSpokenPrompt(next.target), getPromptText(next.target));
    }
  };

  useEffect(() => {
    startNewRound(false);
  }, [itemsSignature, resetToken]);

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
