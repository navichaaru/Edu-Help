import React, { useEffect, useRef, useState } from "react";
import { CATEGORIES } from "../../data/learningData.js";
import { playCelebration, playGentleChime, playTone } from "../../utils/audio.js";
import { SpeakerIcon } from "../ui/Icons.jsx";
import { PictureArt } from "../ui/Illustration.jsx";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const CATEGORY_LIST = Object.values(CATEGORIES);

function buildCategoryPairBag() {
  const pairs = [];
  for (let i = 0; i < CATEGORY_LIST.length; i += 1) {
    for (let j = 0; j < CATEGORY_LIST.length; j += 1) {
      if (i !== j) {
        pairs.push([CATEGORY_LIST[i], CATEGORY_LIST[j]]);
      }
    }
  }
  return shuffle(pairs);
}

/**
 * Odd One Out game: shows 2 items from one category and 1 item from another.
 * Uses a non-repeating pair bag so every round feels fresh.
 */
export default function OddOneOutView({ resetToken, soundEnabled, onSpeak }) {
  const pairBagRef = useRef([]);

  const drawRound = () => {
    if (pairBagRef.current.length === 0) {
      pairBagRef.current = buildCategoryPairBag();
    }
    const [majorityCat, oddCat] = pairBagRef.current.shift();
    const pairItems = shuffle(majorityCat.items).slice(0, 2);
    const oddItem = shuffle(oddCat.items)[0];
    return {
      majorityTitle: majorityCat.title,
      oddTitle: oddCat.title,
      oddId: oddItem.id,
      options: shuffle([...pairItems, oddItem])
    };
  };

  const [round, setRound] = useState(() => drawRound());
  const [solved, setSolved] = useState(false);
  const [wiggleKey, setWiggleKey] = useState(null);

  const startNext = (announce = false) => {
    const next = drawRound();
    setRound(next);
    setSolved(false);
    setWiggleKey(null);
    if (announce) {
      playGentleChime(soundEnabled);
      onSpeak("Which one is different? Tap the odd one out!", "Which one is different?");
    }
  };

  useEffect(() => {
    pairBagRef.current = [];
    startNext(false);
  }, [resetToken]);

  const handleTap = (opt) => {
    if (solved) return;
    if (opt.id === round.oddId) {
      setSolved(true);
      playCelebration(soundEnabled);
      onSpeak(
        `Yay! ${opt.name} is different! The other two are ${round.majorityTitle}.`,
        `Yay! ${opt.name} is the odd one out!`
      );
    } else {
      setWiggleKey(`${opt.id}-${Date.now()}`);
      playTone(soundEnabled, 392, 0.14, 0, 0.07);
      onSpeak(`Two of them belong together! Which one is different?`, "Try another one!");
    }
  };

  return (
    <section id="view-odd" className="view active" aria-label="Odd One Out game">
      <div className="game-board">
        <div className="game-header">
          <button
            type="button"
            className="game-prompt-btn"
            onClick={() => {
              playGentleChime(soundEnabled);
              onSpeak("Which one is different? Tap the odd one out!", "Which one is different?");
            }}
          >
            <SpeakerIcon className="btn-icon" />
            <span>Which one is different?</span>
          </button>
        </div>

        <div className="quiz-options-grid">
          {round.options.map((opt) => {
            const isOdd = opt.id === round.oddId;
            const isWiggling = wiggleKey && wiggleKey.startsWith(`${opt.id}-`);
            return (
              <button
                key={opt.id}
                type="button"
                className={`quiz-option-card${solved && isOdd ? " quiz-correct pop-animate" : ""}${isWiggling ? " quiz-wiggle" : ""}`}
                style={{
                  background: opt.bg || "#FFFFFF",
                  borderColor: solved && isOdd ? "#3E9C67" : `${opt.color || "#CBD5E1"}55`
                }}
                onClick={() => handleTap(opt)}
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
            onClick={() => startNext(true)}
          >
            Next Puzzle
          </button>
        )}
      </div>
    </section>
  );
}
