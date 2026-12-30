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

const NUMBER_TABS = [
  { id: "learn", label: "Learn (1–50)" },
  { id: "count", label: "Count Game" },
  { id: "find", label: "Find Number" }
];

const DECADES = [
  { label: "1–10", start: 0, end: 10 },
  { label: "11–20", start: 10, end: 20 },
  { label: "21–30", start: 20, end: 30 },
  { label: "31–40", start: 30, end: 40 },
  { label: "41–50", start: 40, end: 50 }
];

const COUNT_GAME_NUMBERS = NUMBERS.slice(0, 10);
const FIND_RANGE_POOLS = {
  "1-10": NUMBERS.slice(0, 10),
  "1-20": NUMBERS.slice(0, 20),
  "1-50": NUMBERS
};

export default function NumbersView({ index, resetToken, onChangeIndex, soundEnabled, onSpeak }) {
  const [mode, setMode] = useState("learn");
  const [findRange, setFindRange] = useState("1-20");
  const [countedOrder, setCountedOrder] = useState({});
  const [countedTens, setCountedTens] = useState({});
  const [heroPopKey, setHeroPopKey] = useState(0);
  const [poppedItem, setPoppedItem] = useState(null);

  const item = NUMBERS[index] || NUMBERS[0];
  const noun = item.value === 1 ? item.singular : item.plural;
  const tens = Math.floor(item.value / 10);
  const ones = item.value % 10;
  const activeDecadeIdx = Math.floor((item.value - 1) / 10);
  const activeDecade = DECADES[activeDecadeIdx] || DECADES[0];
  const decadeNumbers = NUMBERS.slice(activeDecade.start, activeDecade.end);

  useEffect(() => {
    setCountedOrder({});
    setCountedTens({});
    setPoppedItem(null);
  }, [index, resetToken]);

  const selectNumber = (nextIdx) => {
    const wrapped = (nextIdx + NUMBERS.length) % NUMBERS.length;
    onChangeIndex(wrapped);
    setHeroPopKey((k) => k + 1);
    const nextItem = NUMBERS[wrapped];
    const nextNoun = nextItem.value === 1 ? nextItem.singular : nextItem.plural;
    playGentleChime(soundEnabled);
    if (nextItem.value <= 10) {
      onSpeak(`${nextItem.word}. ${nextItem.word} ${nextNoun}.`, `${nextItem.value} — ${nextItem.word} ${nextNoun}`);
    } else {
      onSpeak(`${nextItem.word}!`, `${nextItem.value} — ${nextItem.word}`);
    }
  };

  const handleHeroTap = () => {
    setHeroPopKey((k) => k + 1);
    playGentleChime(soundEnabled);
    if (item.value <= 10) {
      onSpeak(`${item.word}! ${item.word} ${noun}.`, `${item.value} — ${item.word} ${noun}`);
    } else {
      const breakdown = ones === 0 ? `${tens} tens` : `${tens} ${tens === 1 ? "ten" : "tens"} and ${ones}`;
      onSpeak(`${item.word}! ${breakdown}.`, `${item.value} — ${item.word}`);
    }
  };

  const handleObjectTap = (objIdx) => {
    let orderNum = countedOrder[objIdx];
    let nextMap = countedOrder;

    if (!orderNum) {
      orderNum = Object.keys(countedOrder).length + 1;
      nextMap = { ...countedOrder, [objIdx]: orderNum };
      setCountedOrder(nextMap);
    }

    setPoppedItem(`obj-${objIdx}-${Date.now()}`);
    playTone(soundEnabled, PENTATONIC[(orderNum - 1) % PENTATONIC.length], 0.2, 0, 0.12);

    if (item.value <= 10) {
      if (Object.keys(nextMap).length === item.value) {
        playCelebration(soundEnabled);
        onSpeak(`${orderNum}! ${item.word} ${noun}!`, `${orderNum} — ${item.word} ${noun}!`);
      } else {
        onSpeak(String(orderNum), `${orderNum}!`);
      }
    } else {
      const total = tens * 10 + orderNum;
      if (Object.keys(nextMap).length === ones && Object.keys(countedTens).length === tens) {
        playCelebration(soundEnabled);
        onSpeak(`${total}! ${item.word}!`, `${total} — ${item.word}!`);
      } else {
        onSpeak(String(total), `${total}!`);
      }
    }
  };

  const handleTenTap = (tenIdx) => {
    const nextTens = { ...countedTens, [tenIdx]: true };
    setCountedTens(nextTens);
    setPoppedItem(`ten-${tenIdx}-${Date.now()}`);
    const spokenVal = (tenIdx + 1) * 10;
    playTone(soundEnabled, PENTATONIC[tenIdx % PENTATONIC.length], 0.22, 0, 0.12);
    if (ones === 0 && Object.keys(nextTens).length === tens) {
      playCelebration(soundEnabled);
      onSpeak(`${spokenVal}! ${item.word}!`, `${spokenVal} — ${item.word}!`);
    } else {
      onSpeak(String(spokenVal), `${spokenVal}!`);
    }
  };

  const swipeHandlers = useSwipe({
    onSwipeLeft: () => selectNumber(index + 1),
    onSwipeRight: () => selectNumber(index - 1)
  });

  return (
    <div className="module-with-toggle">
      <ModeToggle mode={mode} onChange={setMode} tabs={NUMBER_TABS} />

      {mode === "count" ? (
        <FindMatchGame
          items={COUNT_GAME_NUMBERS}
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
      ) : mode === "find" ? (
        <div className="number-find-wrap">
          <div className="decade-bar" role="group" aria-label="Number game range">
            {["1-10", "1-20", "1-50"].map((r) => (
              <button
                key={r}
                type="button"
                className={`decade-pill${findRange === r ? " active" : ""}`}
                onClick={() => setFindRange(r)}
              >
                {r.replace("-", "–")}
              </button>
            ))}
          </div>

          <FindMatchGame
            items={FIND_RANGE_POOLS[findRange]}
            resetToken={`${resetToken}-${findRange}`}
            soundEnabled={soundEnabled}
            onSpeak={onSpeak}
            getKey={(n) => String(n.value)}
            getPromptText={(t) => `Find number ${t.word}!`}
            getSpokenPrompt={(t) => `Where is number ${t.word}? Tap ${t.word}!`}
            getSuccessSpeech={(t) => `Yay! That is ${t.word}!`}
            renderOption={(opt) => (
              <>
                <span className="quiz-big-letter" style={{ color: opt.color }}>
                  {opt.value}
                </span>
                <span className="quiz-label">{opt.word}</span>
              </>
            )}
          />
        </div>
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
            <div className="numbers-bottom-controls">
              <div className="decade-bar" role="group" aria-label="Jump to number group">
                {DECADES.map((d, dIdx) => (
                  <button
                    key={d.label}
                    type="button"
                    className={`decade-pill${activeDecadeIdx === dIdx ? " active" : ""}`}
                    onClick={() => selectNumber(d.start)}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
              <PickerRail
                id="number-rail"
                ariaLabel={`Browse numbers ${activeDecade.label}`}
                centered
                items={decadeNumbers}
                selectedIndex={index - activeDecade.start}
                onSelect={(localIdx) => selectNumber(activeDecade.start + localIdx)}
                getKey={(entry) => entry.value}
                getAriaLabel={(entry) => `Number ${entry.value}`}
                getSelectedStyle={(entry) => ({ background: entry.color, borderColor: entry.color })}
                renderItem={(entry) => entry.value}
              />
            </div>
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
              aria-label={`${item.value}, ${item.word}. Tap to hear.`}
              onClick={handleHeroTap}
            >
              <span id="number-digit" className="number-digit" style={{ color: item.color }}>
                {item.value}
              </span>
              <span id="number-caption" className="number-caption">
                {item.value <= 10 ? `${item.word} ${noun}` : item.word}
              </span>
              <TapHint label="Tap to count" />
            </button>

            {item.value <= 10 ? (
              <div id="number-objects" className={`number-objects count-${item.value}`} aria-label="Countable objects">
                {Array.from({ length: item.value }, (_, i) => {
                  const order = countedOrder[i];
                  const isPopping = poppedItem && poppedItem.startsWith(`obj-${i}-`);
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
            ) : (
              <div className="tens-ones-panel" aria-label={`${tens} tens and ${ones} ones`}>
                <div className="tens-row">
                  {Array.from({ length: tens }, (_, tIdx) => {
                    const isCounted = Boolean(countedTens[tIdx]);
                    const isPopping = poppedItem && poppedItem.startsWith(`ten-${tIdx}-`);
                    return (
                      <button
                        key={`ten-${tIdx}`}
                        type="button"
                        className={`ten-bundle-btn${isCounted ? " counted" : ""}${isPopping ? " pop-animate" : ""}`}
                        style={{ borderColor: isCounted ? "#FFB703" : `${item.color}55` }}
                        onClick={() => handleTenTap(tIdx)}
                      >
                        <span className="ten-bundle-badge" style={{ background: item.color }}>
                          {(tIdx + 1) * 10}
                        </span>
                        <div className="ten-dots-grid" aria-hidden="true">
                          {Array.from({ length: 10 }, (_, d) => (
                            <span key={d} className="ten-dot" style={{ background: item.color }} />
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {ones > 0 && (
                  <div className="ones-row">
                    {Array.from({ length: ones }, (_, i) => {
                      const order = countedOrder[i];
                      const isPopping = poppedItem && poppedItem.startsWith(`obj-${i}-`);
                      return (
                        <button
                          key={`one-${i}`}
                          type="button"
                          className={`count-item-btn count-one-btn${order ? " counted" : ""}${isPopping ? " pop-animate" : ""}`}
                          aria-label={`Count ${tens * 10 + i + 1}`}
                          onClick={() => handleObjectTap(i)}
                        >
                          <SvgIcon name={item.item} />
                          <span className="count-badge" aria-hidden="true">
                            {order ? tens * 10 + order : ""}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </ActivityStage>
      )}
    </div>
  );
}
