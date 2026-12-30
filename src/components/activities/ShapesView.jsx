import React, { useState } from "react";
import { SHAPES } from "../../data/learningData.js";
import { useSwipe } from "../../hooks/useSwipe.js";
import { playGentleChime } from "../../utils/audio.js";
import ActivityStage from "../ui/ActivityStage.jsx";
import ModeToggle from "../ui/ModeToggle.jsx";
import PickerRail from "../ui/PickerRail.jsx";
import TapHint from "../ui/TapHint.jsx";
import { ShapeGraphic, SvgIcon } from "../ui/Illustration.jsx";
import ShapeDragGame from "./games/ShapeDragGame.jsx";
import FindMatchGame from "./games/FindMatchGame.jsx";

const SHAPE_TABS = [
  { id: "learn", label: "Learn" },
  { id: "drag", label: "Drag & Drop" },
  { id: "find", label: "Find Shape" }
];

export default function ShapesView({ index, resetToken, onChangeIndex, soundEnabled, onSpeak }) {
  const [mode, setMode] = useState("learn");
  const [shapePopKey, setShapePopKey] = useState(0);
  const [poppedExample, setPoppedExample] = useState(null);
  const shape = SHAPES[index];

  const selectShape = (nextIdx) => {
    const wrapped = (nextIdx + SHAPES.length) % SHAPES.length;
    onChangeIndex(wrapped);
    setShapePopKey((k) => k + 1);
    const nextShape = SHAPES[wrapped];
    playGentleChime(soundEnabled);
    onSpeak(nextShape.spoken, nextShape.name);
  };

  const handleHeroTap = () => {
    setShapePopKey((k) => k + 1);
    playGentleChime(soundEnabled);
    onSpeak(shape.spoken, shape.name);
  };

  const handleExampleTap = (ex, exIdx) => {
    setPoppedExample(`${exIdx}-${Date.now()}`);
    playGentleChime(soundEnabled);
    onSpeak(ex.spoken, `${ex.label} (${shape.name})`);
  };

  const swipeHandlers = useSwipe({
    onSwipeLeft: () => selectShape(index + 1),
    onSwipeRight: () => selectShape(index - 1)
  });

  return (
    <div className="module-with-toggle">
      <ModeToggle mode={mode} onChange={setMode} tabs={SHAPE_TABS} />

      {mode === "drag" ? (
        <ShapeDragGame
          resetToken={resetToken}
          soundEnabled={soundEnabled}
          onSpeak={onSpeak}
        />
      ) : mode === "find" ? (
        <FindMatchGame
          items={SHAPES}
          resetToken={resetToken}
          soundEnabled={soundEnabled}
          onSpeak={onSpeak}
          getKey={(s) => s.id}
          getPromptText={(t) => `Find the ${t.name}!`}
          getSpokenPrompt={(t) => `Where is the ${t.name}? Tap the ${t.name}!`}
          getSuccessSpeech={(t) => `Yay! That is a ${t.name}!`}
          renderOption={(opt) => (
            <>
              <div className="quiz-art">
                <ShapeGraphic shapeId={opt.id} color={opt.color} />
              </div>
              <span className="quiz-label">{opt.name}</span>
            </>
          )}
        />
      ) : (
        <ActivityStage
          id="view-shapes"
          className="view-shapes"
          ariaLabel="Shapes activity"
          prevId="shape-prev"
          nextId="shape-next"
          prevLabel="Previous shape"
          nextLabel="Next shape"
          onPrev={() => selectShape(index - 1)}
          onNext={() => selectShape(index + 1)}
          bottomBar={
            <PickerRail
              id="shape-rail"
              ariaLabel="Browse shapes"
              centered
              pillClassName="rail-pill-shape"
              items={SHAPES}
              selectedIndex={index}
              onSelect={selectShape}
              getKey={(entry) => entry.id}
              getAriaLabel={(entry) => entry.name}
              getSelectedStyle={(entry) => ({
                background: entry.bg,
                borderColor: entry.color,
                color: entry.color
              })}
              renderItem={(entry) => <ShapeGraphic shapeId={entry.id} color={entry.color} />}
            />
          }
        >
          <div
            id="shape-card"
            className="spotlight-card shape-card"
            style={{ background: shape.bg, borderColor: `${shape.color}55` }}
            {...swipeHandlers}
          >
            <button
              id="shape-hero"
              className="shape-hero"
              type="button"
              aria-label={`${shape.name}. Tap to hear.`}
              onClick={handleHeroTap}
            >
              <div key={shapePopKey} id="shape-figure" className="shape-figure pop-animate">
                <ShapeGraphic shapeId={shape.id} color={shape.color} />
              </div>
              <div id="shape-name" className="shape-name" style={{ color: shape.color }}>
                {shape.name}
              </div>
              <TapHint label="Tap to hear" />
            </button>

            <div className="shape-examples-panel">
              <p className="shape-examples-title">Look! We see it in:</p>
              <div id="shape-examples" className="shape-examples-grid">
                {shape.examples.map((ex, exIdx) => {
                  const isPopping = poppedExample && poppedExample.startsWith(`${exIdx}-`);
                  return (
                    <button
                      key={ex.label}
                      type="button"
                      className={`shape-example-btn${isPopping ? " pop-animate" : ""}`}
                      onClick={() => handleExampleTap(ex, exIdx)}
                    >
                      <SvgIcon name={ex.icon} />
                      <span className="shape-example-label">{ex.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </ActivityStage>
      )}
    </div>
  );
}
