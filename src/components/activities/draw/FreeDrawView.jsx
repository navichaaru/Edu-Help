import React, { useCallback, useEffect, useRef, useState } from "react";
import { BRUSH_SIZES, DRAW_COLORS } from "../../../data/learningData.js";
import { useDrawingCanvas } from "../../../hooks/useDrawingCanvas.js";
import { playGentleChime, playTone } from "../../../utils/audio.js";
import ConfirmModal from "../../ui/ConfirmModal.jsx";
import { EraserIcon, TrashIcon } from "../../ui/Icons.jsx";
import ColorPalette from "./ColorPalette.jsx";
import BrushPicker from "./BrushPicker.jsx";

const LEGACY_STORAGE_KEY = "edu-help-drawing-v1";
const GALLERY_STORAGE_KEY = "edu-help-drawings-v1";
const MAX_SAVED_DRAWINGS = 16;

const DRAW_TOOLS = [
  { id: "pencil", label: "Pencil", icon: "✏️" },
  { id: "pen", label: "Pen", icon: "🖊️" },
  { id: "brush", label: "Brush", icon: "🖌️" }
];

const STAMP_OPTIONS = [
  { id: "dot", label: "Dot", symbol: "●" },
  { id: "star", label: "Star", symbol: "★" },
  { id: "heart", label: "Heart", symbol: "♥" },
  { id: "flower", label: "Flower", symbol: "✿" }
];

const MIRROR_OPTIONS = [
  { mode: 1, label: "Off" },
  { mode: 2, label: "2×" },
  { mode: 4, label: "4×" }
];

function createDrawingId() {
  return `draw-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function formatSavedTime(ts) {
  try {
    return new Date(ts).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
  } catch (_) {
    return "Saved";
  }
}

function loadGallery() {
  try {
    const raw = localStorage.getItem(GALLERY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
    const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy) {
      return [{ id: createDrawingId(), dataUrl: legacy, updatedAt: Date.now() }];
    }
  } catch (_) {}
  return [];
}

function persistGallery(list) {
  try {
    localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(list));
  } catch (_) {
    try {
      if (list.length > 1) {
        localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(list.slice(0, -1)));
      }
    } catch (_) {}
  }
}

export default function FreeDrawView({ soundEnabled, requestClearSignal, onToast }) {
  const [gallery, setGallery] = useState(() => loadGallery());
  const [activeId, setActiveId] = useState(() => {
    const initial = loadGallery();
    return initial[0]?.id || createDrawingId();
  });
  const [drawColor, setDrawColor] = useState(DRAW_COLORS[0].value);
  const [brushSize, setBrushSize] = useState(BRUSH_SIZES[1].size);
  const [tool, setTool] = useState("pen");
  const [stamp, setStamp] = useState(null);
  const [mirrorMode, setMirrorMode] = useState(1);
  const [showClearModal, setShowClearModal] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  // Scribumi-style "Wake Up" living doodle play state
  const [awakeCutout, setAwakeCutout] = useState(null);
  const [doodlePos, setDoodlePos] = useState({ x: 50, y: 50 });
  const [doodleHop, setDoodleHop] = useState(false);
  const [doodleSparkles, setDoodleSparkles] = useState([]);
  const stageRef = useRef(null);
  const draggingDoodleRef = useRef(false);

  const initialDrawing = gallery.find((d) => d.id === activeId)?.dataUrl || null;

  const saveSnapshot = useCallback(
    (dataUrl, targetId = activeId) => {
      if (!dataUrl) return;
      setGallery((prev) => {
        const now = Date.now();
        const existing = prev.find((d) => d.id === targetId);
        let next;
        if (existing) {
          next = [
            { ...existing, dataUrl, updatedAt: now },
            ...prev.filter((d) => d.id !== targetId)
          ];
        } else {
          next = [{ id: targetId, dataUrl, updatedAt: now }, ...prev];
        }
        next = next.slice(0, MAX_SAVED_DRAWINGS);
        persistGallery(next);
        return next;
      });
      setSavedNotice(true);
    },
    [activeId]
  );

  const {
    canvasRef,
    hasDrawing,
    canUndo,
    undoLastStroke,
    clearCanvas,
    loadDataUrl,
    exportDataUrl,
    exportDoodleCutout,
    canvasProps
  } = useDrawingCanvas({
    initialDataUrl: initialDrawing,
    color: drawColor,
    brushSize,
    tool,
    stamp,
    mirrorMode,
    onStrokeEnd: (dataUrl) => saveSnapshot(dataUrl, activeId)
  });

  useEffect(() => {
    if (!savedNotice) return undefined;
    const t = window.setTimeout(() => setSavedNotice(false), 1800);
    return () => window.clearTimeout(t);
  }, [savedNotice]);

  useEffect(() => {
    if (requestClearSignal > 0) setShowClearModal(true);
  }, [requestClearSignal]);

  const spawnSparkle = useCallback((xPct, yPct) => {
    const id = `${Date.now()}-${Math.random()}`;
    setDoodleSparkles((prev) => [...prev.slice(-10), { id, x: xPct, y: yPct }]);
    window.setTimeout(() => {
      setDoodleSparkles((prev) => prev.filter((s) => s.id !== id));
    }, 900);
  }, []);

  const triggerHop = useCallback(() => {
    setDoodleHop(false);
    requestAnimationFrame(() => setDoodleHop(true));
    playTone(soundEnabled, 523.25, 0.12, 0, 0.12);
    playTone(soundEnabled, 783.99, 0.16, 0.08, 0.1);
  }, [soundEnabled]);

  const handleWakeUp = () => {
    if (!hasDrawing) {
      onToast("Draw a little doodle first!");
      return;
    }
    const cutout = exportDoodleCutout();
    if (!cutout) {
      onToast("Draw a little doodle first!");
      return;
    }
    setAwakeCutout(cutout);
    setDoodlePos({ x: 50, y: 52 });
    playGentleChime(soundEnabled);
    onToast("Your drawing woke up! Tap to play!");
  };

  const handleStagePointerDown = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const xPct = Math.max(12, Math.min(88, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(18, Math.min(82, ((e.clientY - rect.top) / rect.height) * 100));
    setDoodlePos({ x: xPct, y: yPct });
    spawnSparkle(xPct, yPct);
    triggerHop();
  };

  const handleDoodlePointerDown = (e) => {
    e.stopPropagation();
    draggingDoodleRef.current = true;
    triggerHop();
  };

  const handleStagePointerMove = (e) => {
    if (!draggingDoodleRef.current || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const xPct = Math.max(12, Math.min(88, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(18, Math.min(82, ((e.clientY - rect.top) / rect.height) * 100));
    setDoodlePos({ x: xPct, y: yPct });
  };

  const handleStagePointerUp = () => {
    draggingDoodleRef.current = false;
  };

  const handleConfirmClear = () => {
    setShowClearModal(false);
    clearCanvas();
    setGallery((prev) => {
      const next = prev.filter((d) => d.id !== activeId);
      persistGallery(next);
      return next;
    });
    playGentleChime(soundEnabled);
    onToast("Fresh page ready!");
  };

  const handleNewDrawing = () => {
    if (hasDrawing) {
      const currentUrl = exportDataUrl();
      if (currentUrl) saveSnapshot(currentUrl, activeId);
    }
    const nextId = createDrawingId();
    setActiveId(nextId);
    clearCanvas();
    playGentleChime(soundEnabled);
    onToast("New blank page ready!");
  };

  const handleOpenDrawing = (entry) => {
    if (hasDrawing && activeId !== entry.id) {
      const currentUrl = exportDataUrl();
      if (currentUrl) saveSnapshot(currentUrl, activeId);
    }
    setActiveId(entry.id);
    loadDataUrl(entry.dataUrl);
    setShowGallery(false);
    playGentleChime(soundEnabled);
    onToast("Drawing opened — keep creating!");
  };

  const handleDeleteDrawing = (e, entryId) => {
    e.stopPropagation();
    setGallery((prev) => {
      const next = prev.filter((d) => d.id !== entryId);
      persistGallery(next);
      return next;
    });
    if (entryId === activeId) {
      setActiveId(createDrawingId());
      clearCanvas();
    }
    playTone(soundEnabled, 392, 0.12, 0, 0.08);
  };

  const handleDownloadPng = () => {
    const url = exportDataUrl();
    if (!url) {
      onToast("Draw something first to save!");
      return;
    }
    const link = document.createElement("a");
    link.download = `edu-help-drawing-${new Date().toISOString().slice(0, 10)}.png`;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    playGentleChime(soundEnabled);
    onToast("Picture saved!");
  };

  const cycleMirrorMode = () => {
    const order = [1, 2, 4];
    const next = order[(order.indexOf(mirrorMode) + 1) % order.length];
    setMirrorMode(next);
    playTone(soundEnabled, 659.25, 0.1, 0, 0.08);
    if (next === 1) onToast("Mirror mode off");
    else onToast(`Mirror mode ${next}× — draw on one side!`);
  };

  const isEraser = tool === "eraser" && !stamp;
  const activeMirror = MIRROR_OPTIONS.find((m) => m.mode === mirrorMode) || MIRROR_OPTIONS[0];

  return (
    <section id="view-draw" className="view view-draw active" aria-label="Free draw board">
      <div className="draw-layout">
        <div className="draw-top-actions" aria-label="Drawing file controls">
          <div className="draw-file-buttons">
            <button
              id="btn-new-drawing"
              type="button"
              className="pill-btn draw-action-btn"
              onClick={handleNewDrawing}
            >
              <span aria-hidden="true">＋</span>
              <span>New</span>
            </button>

            <button
              id="btn-open-gallery"
              type="button"
              className="pill-btn draw-action-btn"
              onClick={() => {
                if (hasDrawing) {
                  const currentUrl = exportDataUrl();
                  if (currentUrl) saveSnapshot(currentUrl, activeId);
                }
                setShowGallery(true);
              }}
            >
              <span aria-hidden="true">🖼️</span>
              <span>Saved ({gallery.length})</span>
            </button>

            <button
              id="btn-undo-draw"
              type="button"
              className="pill-btn draw-action-btn"
              disabled={!canUndo}
              onClick={() => {
                if (undoLastStroke()) {
                  playTone(soundEnabled, 440, 0.08, 0, 0.07);
                }
              }}
            >
              <span aria-hidden="true">↶</span>
              <span>Undo</span>
            </button>

            <button
              id="btn-mirror-draw"
              type="button"
              className={`pill-btn draw-action-btn${mirrorMode > 1 ? " is-mirror-active" : ""}`}
              onClick={cycleMirrorMode}
            >
              <span aria-hidden="true">🦋</span>
              <span>Mirror: {activeMirror.label}</span>
            </button>

            <button
              id="btn-wake-doodle"
              type="button"
              className="pill-btn draw-action-btn draw-wake-btn"
              onClick={handleWakeUp}
            >
              <span aria-hidden="true">✨</span>
              <span>Wake Up!</span>
            </button>

            <button
              id="btn-save-png"
              type="button"
              className="pill-btn draw-action-btn"
              onClick={handleDownloadPng}
            >
              <span aria-hidden="true">↓</span>
              <span>PNG</span>
            </button>
          </div>

          <span className={`draw-save-badge${savedNotice ? " is-flashing" : ""}`}>
            {hasDrawing ? (savedNotice ? "✓ Saved" : "Auto-saved") : "Blank page"}
          </span>
        </div>

        <div className="canvas-frame">
          <canvas ref={canvasRef} id="draw-canvas" aria-label="Drawing board" {...canvasProps} />

          {/* Mirror symmetry guide lines (non-blocking visual cue) */}
          {mirrorMode >= 2 && (
            <div className="mirror-guide-vertical" aria-hidden="true" />
          )}
          {mirrorMode === 4 && (
            <div className="mirror-guide-horizontal" aria-hidden="true" />
          )}

          <div
            id="canvas-empty-hint"
            className={`canvas-empty-hint${hasDrawing ? " hidden-hint" : ""}`}
            aria-hidden="true"
          >
            {mirrorMode > 1
              ? "Draw on one side to see the magic reflection!"
              : "Draw here with your finger!"}
          </div>

          {/* Scribumi-style living doodle friend play stage */}
          {awakeCutout && (
            <div
              ref={stageRef}
              className="doodle-play-stage"
              role="region"
              aria-label="Your doodle came to life! Tap anywhere to lead it over."
              onPointerDown={handleStagePointerDown}
              onPointerMove={handleStagePointerMove}
              onPointerUp={handleStagePointerUp}
              onPointerCancel={handleStagePointerUp}
            >
              {doodleSparkles.map((s) => (
                <span
                  key={s.id}
                  className="doodle-sparkle"
                  style={{ left: `${s.x}%`, top: `${s.y}%` }}
                  aria-hidden="true"
                >
                  ✦
                </span>
              ))}

              <div
                className={`doodle-creature${doodleHop ? " is-hopping" : ""}`}
                style={{ left: `${doodlePos.x}%`, top: `${doodlePos.y}%` }}
                onPointerDown={handleDoodlePointerDown}
                onAnimationEnd={() => setDoodleHop(false)}
              >
                <div className="doodle-eyes" aria-hidden="true">
                  <span className="doodle-eye">
                    <span className="doodle-pupil" />
                  </span>
                  <span className="doodle-eye">
                    <span className="doodle-pupil" />
                  </span>
                </div>
                <img src={awakeCutout} alt="Your drawing friend" className="doodle-sprite" draggable={false} />
                <div className="doodle-feet" aria-hidden="true">
                  <span className="doodle-foot doodle-foot-left" />
                  <span className="doodle-foot doodle-foot-right" />
                </div>
              </div>

              <div className="doodle-play-bar" onPointerDown={(e) => e.stopPropagation()}>
                <span className="doodle-play-hint">Tap anywhere to lead your friend!</span>
                <button
                  type="button"
                  className="pill-btn draw-action-btn"
                  onClick={() => setAwakeCutout(null)}
                >
                  ✏️ Keep Drawing
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="draw-toolbar" aria-label="Drawing tools">
          <ColorPalette
            colors={DRAW_COLORS}
            selectedColor={drawColor}
            disabled={isEraser}
            onSelect={(value) => {
              setDrawColor(value);
              if (isEraser) setTool("pen");
              playTone(soundEnabled, 659.25, 0.1, 0, 0.08);
            }}
          />

          <div className="draw-tools-group">
            <div className="draw-tool-pills" role="group" aria-label="Drawing style">
              {DRAW_TOOLS.map((t) => (
                <button
                  key={t.id}
                  id={`btn-tool-${t.id}`}
                  type="button"
                  className={`tool-btn draw-style-btn${tool === t.id && !stamp ? " is-active" : ""}`}
                  aria-pressed={tool === t.id && !stamp}
                  onClick={() => {
                    setStamp(null);
                    setTool(t.id);
                    playTone(soundEnabled, 587.33, 0.1, 0, 0.08);
                  }}
                >
                  <span aria-hidden="true">{t.icon}</span>
                  <span>{t.label}</span>
                </button>
              ))}
            </div>

            <div className="draw-stamp-pills" role="group" aria-label="Stamps">
              {STAMP_OPTIONS.map((st) => (
                <button
                  key={st.id}
                  id={`btn-stamp-${st.id}`}
                  type="button"
                  className={`stamp-btn${stamp === st.id ? " is-active" : ""}`}
                  aria-label={`${st.label} stamp`}
                  aria-pressed={stamp === st.id}
                  title={`${st.label} stamp`}
                  onClick={() => {
                    setStamp((prev) => (prev === st.id ? null : st.id));
                    playTone(soundEnabled, 783.99, 0.08, 0, 0.08);
                  }}
                >
                  {st.symbol}
                </button>
              ))}
            </div>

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
                setStamp(null);
                setTool((prev) => (prev === "eraser" ? "pen" : "eraser"));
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

      {showGallery && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Saved drawings"
          onClick={() => setShowGallery(false)}
        >
          <div className="gallery-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="gallery-modal-header">
              <h2 className="gallery-modal-title">My Saved Drawings</h2>
              <button
                type="button"
                className="audio-close-btn"
                onClick={() => setShowGallery(false)}
              >
                Done
              </button>
            </div>

            {gallery.length === 0 ? (
              <p className="gallery-empty">
                No saved drawings yet — start doodling and we&apos;ll save it automatically!
              </p>
            ) : (
              <div className="gallery-grid">
                {gallery.map((entry) => (
                  <div
                    key={entry.id}
                    className={`gallery-item${entry.id === activeId ? " is-current" : ""}`}
                    onClick={() => handleOpenDrawing(entry)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleOpenDrawing(entry);
                      }
                    }}
                  >
                    <img
                      src={entry.dataUrl}
                      alt={`Saved drawing from ${formatSavedTime(entry.updatedAt)}`}
                      className="gallery-thumb"
                    />
                    <div className="gallery-item-meta">
                      <span>{entry.id === activeId ? "Editing now" : formatSavedTime(entry.updatedAt)}</span>
                      <button
                        type="button"
                        className="gallery-delete-btn"
                        aria-label="Delete drawing"
                        onClick={(e) => handleDeleteDrawing(e, entry.id)}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <ConfirmModal
        open={showClearModal}
        title="Erase this page?"
        message="This will clear the current drawing. You can also tap New to keep it saved."
        cancelLabel="Keep Drawing"
        confirmLabel="Erase Page"
        onCancel={() => setShowClearModal(false)}
        onConfirm={handleConfirmClear}
      />
    </section>
  );
}
