import React, { useEffect, useRef, useState } from "react";
import { SHAPES } from "../../../data/learningData.js";
import { playCelebration, playGentleChime, playTone } from "../../../utils/audio.js";
import { ShapeGraphic } from "../../ui/Illustration.jsx";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Drag-and-drop Shape Sorter game with a non-repeating shuffle bag across all 12 shapes.
 */
export default function ShapeDragGame({ soundEnabled, onSpeak, resetToken }) {
  const bagRef = useRef([]);

  const drawRound = (count = 3) => {
    if (bagRef.current.length < count) {
      bagRef.current = shuffle(SHAPES);
    }
    const slots = bagRef.current.slice(0, count);
    bagRef.current = bagRef.current.slice(count);
    let tray = shuffle(slots);
    if (tray.length > 1 && tray.every((s, idx) => s.id === slots[idx].id)) {
      [tray[0], tray[1]] = [tray[1], tray[0]];
    }
    return { slots, tray };
  };

  const [round, setRound] = useState(() => drawRound(3));
  const [matchedIds, setMatchedIds] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [dragState, setDragState] = useState(null);
  const slotRefs = useRef({});

  useEffect(() => {
    bagRef.current = [];
    setRound(drawRound(3));
    setMatchedIds([]);
    setSelectedId(null);
    setDragState(null);
  }, [resetToken]);

  const completeMatch = (shape) => {
    setMatchedIds((prev) => {
      if (prev.includes(shape.id)) return prev;
      const next = [...prev, shape.id];
      if (next.length === round.slots.length) {
        playCelebration(soundEnabled);
        onSpeak(`Yay! ${shape.name}! You matched all the shapes!`, "All shapes matched!");
      } else {
        playGentleChime(soundEnabled);
        onSpeak(`Yay! ${shape.name}!`, `${shape.name}!`);
      }
      return next;
    });
    setSelectedId(null);
  };

  useEffect(() => {
    if (!dragState) return;

    const handleMove = (e) => {
      e.preventDefault();
      setDragState((prev) => (prev ? { ...prev, x: e.clientX, y: e.clientY } : null));
    };

    const handleUp = (e) => {
      const dragged = dragState.shape;
      let hitMatch = false;

      const targetEl = slotRefs.current[dragged.id];
      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        const pad = 28;
        if (
          e.clientX >= rect.left - pad &&
          e.clientX <= rect.right + pad &&
          e.clientY >= rect.top - pad &&
          e.clientY <= rect.bottom + pad
        ) {
          hitMatch = true;
        }
      }

      setDragState(null);
      if (hitMatch) {
        completeMatch(dragged);
      } else {
        playTone(soundEnabled, 380, 0.12, 0, 0.06);
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: false });
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };
  }, [dragState, round.slots.length, soundEnabled]);

  const handleTrayPointerDown = (e, shape) => {
    if (matchedIds.includes(shape.id)) return;
    e.preventDefault();
    setSelectedId(shape.id);
    setDragState({ shape, x: e.clientX, y: e.clientY });
    playTone(soundEnabled, 523.25, 0.1, 0, 0.08);
  };

  const handleSlotTap = (slotShape) => {
    if (matchedIds.includes(slotShape.id)) return;
    if (selectedId === slotShape.id) {
      completeMatch(slotShape);
    } else if (selectedId) {
      playTone(soundEnabled, 380, 0.12, 0, 0.06);
      onSpeak(`Try the ${slotShape.name} spot!`, `That spot is ${slotShape.name}`);
    } else {
      onSpeak(`Drag the ${slotShape.name} here!`, `Find the ${slotShape.name}`);
    }
  };

  const allDone = matchedIds.length === round.slots.length;

  return (
    <div className="game-board">
      <div className="game-header">
        <p className="game-prompt">
          {allDone ? "Great job! Every shape is home!" : "Drag each shape into its matching spot!"}
        </p>
      </div>

      <div className="shape-slots-row">
        {round.slots.map((slot) => {
          const placed = matchedIds.includes(slot.id);
          return (
            <button
              key={slot.id}
              ref={(el) => (slotRefs.current[slot.id] = el)}
              type="button"
              className={`shape-drop-slot${placed ? " placed pop-animate" : ""}`}
              style={{ borderColor: placed ? slot.color : `${slot.color}66`, background: placed ? slot.bg : "#FFFFFF" }}
              onClick={() => handleSlotTap(slot)}
              aria-label={`${slot.name} drop spot`}
            >
              <div className="shape-slot-art">
                <ShapeGraphic shapeId={slot.id} color={slot.color} outlineOnly={!placed} />
              </div>
              <span className="shape-slot-label" style={{ color: slot.color }}>
                {slot.name}
              </span>
            </button>
          );
        })}
      </div>

      {allDone ? (
        <button
          type="button"
          className="play-again-btn pop-animate"
          onClick={() => {
            setRound(drawRound(3));
            setMatchedIds([]);
            setSelectedId(null);
            playGentleChime(soundEnabled);
          }}
        >
          Play Again
        </button>
      ) : (
        <div className="shape-tray-row" aria-label="Draggable shapes">
          {round.tray.map((shape) => {
            const placed = matchedIds.includes(shape.id);
            const isDragging = dragState?.shape.id === shape.id;
            const isSelected = selectedId === shape.id;
            return (
              <div
                key={shape.id}
                role="button"
                tabIndex={placed ? -1 : 0}
                aria-label={`Drag ${shape.name}`}
                className={`shape-drag-tile${placed ? " tile-placed" : ""}${isDragging ? " tile-dragging" : ""}${isSelected ? " tile-selected" : ""}`}
                onPointerDown={(e) => handleTrayPointerDown(e, shape)}
              >
                <ShapeGraphic shapeId={shape.id} color={shape.color} />
              </div>
            );
          })}
        </div>
      )}

      {dragState && (
        <div
          className="drag-ghost"
          style={{ left: dragState.x, top: dragState.y }}
          aria-hidden="true"
        >
          <ShapeGraphic shapeId={dragState.shape.id} color={dragState.shape.color} />
        </div>
      )}
    </div>
  );
}
