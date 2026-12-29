import React, { useState } from "react";
import { LETTERS } from "../../data/learningData.js";
import { useSwipe } from "../../hooks/useSwipe.js";
import { playGentleChime } from "../../utils/audio.js";
import ActivityStage from "../ui/ActivityStage.jsx";
import ModeToggle from "../ui/ModeToggle.jsx";
import PickerRail from "../ui/PickerRail.jsx";
import TapHint from "../ui/TapHint.jsx";
import { SparkleIcon } from "../ui/Icons.jsx";
import { SvgIcon } from "../ui/Illustration.jsx";
import FindMatchGame from "./games/FindMatchGame.jsx";

export default function LettersView({ index, resetToken, onChangeIndex, soundEnabled, onSpeak }) {
  const [mode, setMode] = useState("learn");
  const [popKey, setPopKey] = useState(0);
  const item = LETTERS[index];

  const selectLetter = (nextIdx) => {
    const wrapped = (nextIdx + LETTERS.length) % LETTERS.length;
    onChangeIndex(wrapped);
    setPopKey((k) => k + 1);
    const nextItem = LETTERS[wrapped];
    playGentleChime(soundEnabled);
    onSpeak(`${nextItem.letter}. ${nextItem.word}.`, `${nextItem.letter} — ${nextItem.word}`);
  };

  const handleCardTap = () => {
    setPopKey((k) => k + 1);
    playGentleChime(soundEnabled);
    onSpeak(`${item.letter}! ${item.letter} is for ${item.word}.`, `${item.letter} — ${item.word}`);
  };

  const handleSurprise = () => {
    let next = index;
    while (next === index) {
      next = Math.floor(Math.random() * LETTERS.length);
    }
    selectLetter(next);
  };

  const swipeHandlers = useSwipe({
    onSwipeLeft: () => selectLetter(index + 1),
    onSwipeRight: () => selectLetter(index - 1)
  });

  return (
    <div className="module-with-toggle">
      <ModeToggle mode={mode} onChange={setMode} />

      {mode === "game" ? (
        <FindMatchGame
          items={LETTERS}
          resetToken={resetToken}
          soundEnabled={soundEnabled}
          onSpeak={onSpeak}
          getKey={(l) => l.letter}
          getPromptText={(t) => `Find letter ${t.letter} for ${t.word}!`}
          getSpokenPrompt={(t) => `Tap the letter ${t.letter}! ${t.letter} is for ${t.word}.`}
          getSuccessSpeech={(t) => `Yay! ${t.letter} is for ${t.word}!`}
          renderPromptVisual={(t) => (
            <div className="prompt-mini-art">
              <SvgIcon name={t.icon} />
            </div>
          )}
          renderOption={(opt) => (
            <span className="quiz-big-letter" style={{ color: opt.color }}>
              {opt.letter}
            </span>
          )}
        />
      ) : (
        <ActivityStage
          id="view-letters"
          className="view-letters"
          ariaLabel="Letters activity"
          prevId="letter-prev"
          nextId="letter-next"
          prevLabel="Previous letter"
          nextLabel="Next letter"
          onPrev={() => selectLetter(index - 1)}
          onNext={() => selectLetter(index + 1)}
          bottomBar={
            <>
              <button
                id="letter-surprise"
                className="surprise-btn"
                type="button"
                aria-label="Pick a surprise letter"
                onClick={handleSurprise}
              >
                <SparkleIcon />
                <span>Surprise</span>
              </button>
              <PickerRail
                id="letter-rail"
                ariaLabel="Browse letters A to Z"
                items={LETTERS}
                selectedIndex={index}
                onSelect={selectLetter}
                getKey={(entry) => entry.letter}
                getAriaLabel={(entry) => `Letter ${entry.letter}`}
                getSelectedStyle={(entry) => ({ background: entry.color, borderColor: entry.color })}
                renderItem={(entry) => entry.letter}
              />
            </>
          }
        >
          <button
            key={popKey}
            id="letter-card"
            className="spotlight-card letter-card pop-animate"
            type="button"
            aria-label={`${item.letter} — ${item.word}. Tap to hear.`}
            style={{ background: item.bg, borderColor: `${item.color}55` }}
            onClick={handleCardTap}
            {...swipeHandlers}
          >
            <div className="letter-display-group">
              <span id="letter-upper" className="letter-upper" style={{ color: item.color }}>
                {item.letter}
              </span>
              <span id="letter-lower" className="letter-lower" style={{ color: item.color }}>
                {item.letter.toLowerCase()}
              </span>
            </div>

            <div className="letter-word-group">
              <div id="letter-art" className="letter-art">
                <SvgIcon name={item.icon} />
              </div>
              <div id="letter-word" className="letter-word">
                {item.word}
              </div>
              <TapHint label="Tap to hear" />
            </div>
          </button>
        </ActivityStage>
      )}
    </div>
  );
}
