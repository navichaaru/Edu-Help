import React, { useState } from "react";
import { useSwipe } from "../../hooks/useSwipe.js";
import { playGentleChime } from "../../utils/audio.js";
import ActivityStage from "../ui/ActivityStage.jsx";
import ModeToggle from "../ui/ModeToggle.jsx";
import PickerRail from "../ui/PickerRail.jsx";
import TapHint from "../ui/TapHint.jsx";
import { PictureArt } from "../ui/Illustration.jsx";
import FindMatchGame from "./games/FindMatchGame.jsx";
import ShadowMatchGame from "./games/ShadowMatchGame.jsx";

const CATEGORY_TABS = [
  { id: "learn", label: "Learn" },
  { id: "find", label: "Find It" },
  { id: "shadow", label: "Shadow Match" }
];

/**
 * Reusable category explorer (Learn + Find It + Shadow Match) for all picture categories.
 */
export default function CategoryView({
  category,
  index,
  resetToken,
  onChangeIndex,
  soundEnabled,
  onSpeak
}) {
  const [mode, setMode] = useState("learn");
  const [popKey, setPopKey] = useState(0);

  const items = category.items;
  const item = items[index] || items[0];

  const selectItem = (nextIdx) => {
    const wrapped = (nextIdx + items.length) % items.length;
    onChangeIndex(wrapped);
    setPopKey((k) => k + 1);
    const nextItem = items[wrapped];
    playGentleChime(soundEnabled);
    onSpeak(nextItem.spoken, nextItem.name);
  };

  const swipeHandlers = useSwipe({
    onSwipeLeft: () => selectItem(index + 1),
    onSwipeRight: () => selectItem(index - 1)
  });

  return (
    <div className="module-with-toggle">
      <ModeToggle mode={mode} onChange={setMode} tabs={CATEGORY_TABS} />

      {mode === "find" ? (
        <FindMatchGame
          items={items}
          resetToken={resetToken}
          soundEnabled={soundEnabled}
          onSpeak={onSpeak}
          getKey={(it) => it.id}
          getPromptText={(t) => `Find the ${t.name}!`}
          getSpokenPrompt={(t) => `Where is the ${t.name}? Tap the ${t.name}!`}
          getSuccessSpeech={(t) => `Yay! That is the ${t.name}!`}
          renderOption={(opt) => (
            <>
              <div className="quiz-art">
                <PictureArt picture={opt.picture} icon={opt.icon} size="md" />
              </div>
              <span className="quiz-label">{opt.name}</span>
            </>
          )}
        />
      ) : mode === "shadow" ? (
        <ShadowMatchGame
          items={items}
          resetToken={resetToken}
          soundEnabled={soundEnabled}
          onSpeak={onSpeak}
        />
      ) : (
        <ActivityStage
          id={`view-${category.id}`}
          className="view-category"
          ariaLabel={`${category.title} activity`}
          prevId={`${category.id}-prev`}
          nextId={`${category.id}-next`}
          prevLabel={`Previous ${category.title}`}
          nextLabel={`Next ${category.title}`}
          onPrev={() => selectItem(index - 1)}
          onNext={() => selectItem(index + 1)}
          bottomBar={
            <PickerRail
              id={`${category.id}-rail`}
              ariaLabel={`Browse ${category.title}`}
              centered
              pillClassName="rail-pill-shape"
              items={items}
              selectedIndex={index}
              onSelect={selectItem}
              getKey={(entry) => entry.id}
              getAriaLabel={(entry) => entry.name}
              getSelectedStyle={(entry) => ({
                background: entry.bg,
                borderColor: entry.color,
                color: entry.color
              })}
              renderItem={(entry) => (
                <PictureArt picture={entry.picture} icon={entry.icon} size="sm" />
              )}
            />
          }
        >
          <button
            key={popKey}
            className="spotlight-card category-card pop-animate"
            type="button"
            aria-label={`${item.name}. Tap to hear.`}
            style={{ background: item.bg, borderColor: `${item.color}55` }}
            onClick={() => {
              setPopKey((k) => k + 1);
              playGentleChime(soundEnabled);
              onSpeak(item.spoken, item.name);
            }}
            {...swipeHandlers}
          >
            <div className="category-art">
              <PictureArt picture={item.picture} icon={item.icon} size="lg" />
            </div>
            <div className="category-info">
              <span className="category-name" style={{ color: item.color }}>
                {item.name}
              </span>
              <TapHint label="Tap to hear" />
            </div>
          </button>
        </ActivityStage>
      )}
    </div>
  );
}
