import React, { useEffect, useState } from "react";
import { BRUSH_SIZES, DRAW_COLORS } from "../../../data/learningData.js";
import { useDrawingCanvas } from "../../../hooks/useDrawingCanvas.js";
import { playGentleChime, playTone } from "../../../utils/audio.js";
import ConfirmModal from "../../ui/ConfirmModal.jsx";
import { EraserIcon, TrashIcon } from "../../ui/Icons.jsx";
import ColorPalette from "./ColorPalette.jsx";
import BrushPicker from "./BrushPicker.jsx";

const STORAGE_KEY_DRAWING = "edu-help-drawing-v1";

export default function FreeDrawView({ soundEnabled, requestClearSignal, onToast }) {
  const [drawColor, setDrawColor] = useState(DRAW_COLORS[0].value);
  const [brushSize, setBrushSize] = useState(BRUSH_SIZES[1].size);
  const [isEraser, setIsEraser] = useState(false);
  const [showClearModal, setShowClearModal] = useState(false);

  const { canvasRef, hasDrawing, clearCanvas, canvasProps } = useDrawingCanvas({
    storageKey: STORAGE_KEY_DRAWING,
    color: drawColor,
    brushSize,
    isEraser
  });

  useEffect(() => {
    if (requestClearSignal > 0) setShowClearModal(true);
  }, [requestClearSignal]);

  const handleConfirmClear = () => {
    setShowClearModal(false);
    clearCanvas();
    playGentleChime(soundEnabled);
    onToast("Fresh page ready!");
  };

  return (
    <section id="view-draw" className="view view-draw active" aria-label="Free draw board">
      <div className="draw-layout">
        <div className="canvas-frame">
          <canvas ref={canvasRef} id="draw-canvas" aria-label="Drawing board" {...canvasProps} />
          <div
            id="canvas-empty-hint"
            className={`canvas-empty-hint${hasDrawing ? " hidden-hint" : ""}`}
            aria-hidden="true"
          >
            Draw here with your finger!
          </div>
        </div>

        <div className="draw-toolbar" aria-label="Drawing tools">
          <ColorPalette
            colors={DRAW_COLORS}
            selectedColor={drawColor}
            disabled={isEraser}
            onSelect={(value) => {
              setDrawColor(value);
              setIsEraser(false);
              playTone(soundEnabled, 659.25, 0.1, 0, 0.08);
            }}
          />

          <div className="draw-tools-group">
            <BrushPicker
              sizes={BRUSH_SIZES}
              selectedSize={brushSize}
              onSelect={(size) => {
                setBrushSize(size);
                playTone(soundEnabled, 587.33, 0.1, 0, 0.08);
              }}
            />

            <button
              id="btn-eraser"
              className="tool-btn"
              type="button"
              aria-pressed={isEraser}
              aria-label="Eraser"
              onClick={() => {
                setIsEraser((prev) => !prev);
                playTone(soundEnabled, 493.88, 0.1, 0, 0.08);
              }}
            >
              <EraserIcon />
              <span>Eraser</span>
            </button>

            <button
              id="btn-clear-canvas"
              className="tool-btn tool-btn-clear"
              type="button"
              aria-label="Clear drawing"
              onClick={() => setShowClearModal(true)}
            >
              <TrashIcon />
              <span>Clear</span>
            </button>
          </div>
        </div>
      </div>

      <ConfirmModal
        open={showClearModal}
        title="Start a fresh page?"
        message="This will erase the current drawing."
        cancelLabel="Keep Drawing"
        confirmLabel="Erase Page"
        onCancel={() => setShowClearModal(false)}
        onConfirm={handleConfirmClear}
      />
    </section>
  );
}
