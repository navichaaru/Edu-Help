import React, { useEffect, useState } from "react";
import { NUMBERS } from "../../data/learningData.js";
import { useSwipe } from "../../hooks/useSwipe.js";
import { PENTATONIC, playCelebration, playGentleChime, playTone } from "../../utils/audio.js";
import ActivityStage from "../ui/ActivityStage.jsx";
import ModeToggle from "../ui/ModeToggle.jsx";
import PickerRail from "../ui/PickerRail.jsx";
import TapHint from "../ui/TapHint.jsx";
import { SvgIcon } from "../ui/Illustration.jsx";
import FindMatchGame from "./games/FindMatchGame.jsx";

const GAME_NUMBERS = NUMBERS.slice(0, 6);

export default function NumbersView({ index, resetToken, onChangeIndex, soundEnabled, onSpeak }) {
  const [mode, setMode] = useState("learn");
  const [countedOrder, setCountedOrder] = useState({});
  const [heroPopKey, setHeroPopKey] = useState(0);
  const [poppedItem, setPoppedItem] = useState(null);

  const item = NUMBERS[index];
  const noun = item.value === 1 ? item.singular : item.plural;

  useEffect(() => {
    setCountedOrder({});
    setPoppedItem(null);
  }, [index, resetToken]);

  const selectNumber = (nextIdx) => {
    const wrapped = (nextIdx + NUMBERS.length) % NUMBERS.length;
    onChangeIndex(wrapped);
    setHeroPopKey((k) => k + 1);
    const nextItem = NUMBERS[wrapped];
    const nextNoun = nextItem.value === 1 ? nextItem.singular : nextItem.plural;
    playGentleChime(soundEnabled);
    onSpeak(`${nextItem.word}. ${nextItem.word} ${nextNoun}.`, `${nextItem.value} — ${nextItem.word} ${nextNoun}`);
  };

  const handleHeroTap = () => {
    setHeroPopKey((k) => k + 1);
    playGentleChime(soundEnabled);
    onSpeak(`${item.word}! ${item.word} ${noun}.`, `${item.value} — ${item.word} ${noun}`);
  };

  const handleObjectTap = (objIdx) => {
    let orderNum = countedOrder[objIdx];
    let nextMap = countedOrder;

    if (!orderNum) {
      orderNum = Object.keys(countedOrder).length + 1;
      nextMap = { ...countedOrder, [objIdx]: orderNum };
      setCountedOrder(nextMap);
    }

    setPoppedItem(`${objIdx}-${Date.now()}`);
    playTone(soundEnabled, PENTATONIC[(orderNum - 1) % PENTATONIC.length], 0.2, 0, 0.12);

    if (Object.keys(nextMap).length === item.value) {
      playCelebration(soundEnabled);
      onSpeak(`${orderNum}! ${item.word} ${noun}!`, `${orderNum} — ${item.word} ${noun}!`);
    } else {
      onSpeak(String(orderNum), `${orderNum}!`);
    }
  };

  const swipeHandlers = useSwipe({
    onSwipeLeft: () => selectNumber(index + 1),
    onSwipeRight: () => selectNumber(index - 1)
  });

  return (
    <div className="module-with-toggle">
      <ModeToggle mode={mode} onChange={setMode} />

      {mode === "game" ? (
        <FindMatchGame
          items={GAME_NUMBERS}
          resetToken={resetToken}
          soundEnabled={soundEnabled}
          onSpeak={onSpeak}
          getKey={(n) => String(n.value)}
          getPromptText={(t) => `How many ${t.value === 1 ? t.singular : t.plural}?`}
          getSpokenPrompt={(t) => `Count them! How many ${t.value === 1 ? t.singular : t.plural} do you see?`}
          getSuccessSpeech={(t) => `Yay! ${t.word} ${t.value === 1 ? t.singular : t.plural}!`}
          renderPromptVisual={(t) => (
            <div className="prompt-count-row">
              {Array.from({ length: t.value }, (_, i) => (
                <span key={i} className="prompt-count-icon">
                  <SvgIcon name={t.item} />
                </span>
              ))}
            </div>
          )}
          renderOption={(opt) => (
            <span className="quiz-big-letter" style={{ color: opt.color }}>
              {opt.value}
            </span>
          )}
        />
      ) : (
        <ActivityStage
          id="view-numbers"
          className="view-numbers"
          ariaLabel="Numbers activity"
          prevId="number-prev"
          nextId="number-next"
          prevLabel="Previous number"
          nextLabel="Next number"
          onPrev={() => selectNumber(index - 1)}
          onNext={() => selectNumber(index + 1)}
          bottomBar={
            <PickerRail
              id="number-rail"
              ariaLabel="Browse numbers 1 to 10"
              centered
              items={NUMBERS}
              selectedIndex={index}
              onSelect={selectNumber}
              getKey={(entry) => entry.value}
              getAriaLabel={(entry) => `Number ${entry.value}`}
              getSelectedStyle={(entry) => ({ background: entry.color, borderColor: entry.color })}
              renderItem={(entry) => entry.value}
            />
          }
        >
          <div
            id="number-card"
            className="spotlight-card number-card"
            style={{ background: item.bg, borderColor: `${item.color}55` }}
            {...swipeHandlers}
          >
            <button
              key={heroPopKey}
              id="number-hero"
              className="number-hero pop-animate"
              type="button"
              aria-label={`${item.value}, ${item.word} ${noun}. Tap to hear.`}
              onClick={handleHeroTap}
            >
              <span id="number-digit" className="number-digit" style={{ color: item.color }}>
                {item.value}
              </span>
              <span id="number-caption" className="number-caption">
                {item.word} {noun}
              </span>
              <TapHint label="Tap to count" />
            </button>

            <div id="number-objects" className={`number-objects count-${item.value}`} aria-label="Countable objects">
              {Array.from({ length: item.value }, (_, i) => {
                const order = countedOrder[i];
                const isPopping = poppedItem && poppedItem.startsWith(`${i}-`);
                return (
                  <button
                    key={`${item.value}-${i}`}
                    type="button"
                    className={`count-item-btn${order ? " counted" : ""}${isPopping ? " pop-animate" : ""}`}
                    aria-label={`Count ${item.singular} ${i + 1}`}
                    onClick={() => handleObjectTap(i)}
                  >
                    <SvgIcon name={item.item} />
                    <span className="count-badge" aria-hidden="true">
                      {order || ""}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </ActivityStage>
      )}
    </div>
  );
}
