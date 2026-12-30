import React, { useCallback, useEffect, useRef, useState } from "react";
import { BRUSH_SIZES, DRAW_COLORS } from "../../../data/learningData.js";
import { useDrawingCanvas } from "../../../hooks/useDrawingCanvas.js";
import { playGentleChime, playTone } from "../../../utils/audio.js";
import ConfirmModal from "../../ui/ConfirmModal.jsx";
import { EraserIcon, TrashIcon } from "../../ui/Icons.jsx";
import ColorPalette from "./ColorPalette.jsx";
import BrushPicker from "./BrushPicker.jsx";
import DoodlePlayStage from "./DoodlePlayStage.jsx";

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

const DRAW_KINDS = [
  { id: "friend", label: "Friend", icon: "😊" },
  { id: "car", label: "Car", icon: "🚗" },
  { id: "fly", label: "Fly", icon: "🚀" }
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
  const [drawKind, setDrawKind] = useState("friend"); // 'friend' | 'car' | 'fly'
  const kindDraftsRef = useRef({ friend: null, car: null, fly: null });
  const [showClearModal, setShowClearModal] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  // Scribumi-style living doodle friends (up to 2 friends, each editable!)
  const [doodleFriends, setDoodleFriends] = useState([]);
  const [editingFriendSlot, setEditingFriendSlot] = useState(null); // 1 | 2 | null
  const [isPlayingDoodles, setIsPlayingDoodles] = useState(false);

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

  const handleSelectDrawKind = (kindId) => {
    if (kindId === drawKind) {
      setIsPlayingDoodles(false);
      return;
    }
    // Keep the current mode's sketch so switching away shows a clean canvas (or that mode's draft)
    const currentUrl = hasDrawing ? exportDataUrl() : null;
    kindDraftsRef.current[drawKind] = currentUrl || null;

    const targetDraft = kindDraftsRef.current[kindId] || null;
    setDrawKind(kindId);
    setIsPlayingDoodles(false);
    loadDataUrl(targetDraft);
    playTone(soundEnabled, kindId === "car" ? 440 : kindId === "fly" ? 659.25 : 523.25, 0.1, 0, 0.08);
    if (kindId === "car") {
      onToast("Draw a car over the guide, then tap Wake Up!");
    } else if (kindId === "fly") {
      onToast("Draw a plane or rocket, then tap Wake Up!");
    } else {
      onToast("Draw a friend, then tap Wake Up!");
    }
  };

  const handleWakeUp = () => {
    if (!hasDrawing) {
      if (doodleFriends.length > 0) {
        setIsPlayingDoodles(true);
        return;
      }
      onToast(
        drawKind === "car"
          ? "Draw a car first!"
          : drawKind === "fly"
            ? "Draw something that flies first!"
            : "Draw a little doodle first!"
      );
      return;
    }
    const cutout = exportDoodleCutout();
    const sourceDataUrl = exportDataUrl();
    if (!cutout || !sourceDataUrl) {
      onToast("Draw a little doodle first!");
      return;
    }

    const slot = editingFriendSlot || 1;
    const baseLabel = drawKind === "car" ? "Car" : drawKind === "fly" ? "Flyer" : "Friend";
    const friendName = `${baseLabel} ${slot}`;

    setDoodleFriends((prev) => {
      const others = prev.filter((f) => f.id !== slot);
      const updated = [
        ...others,
        { id: slot, name: friendName, cutout, sourceDataUrl, bodyType: drawKind }
      ].sort((a, b) => a.id - b.id);
      return updated;
    });

    setEditingFriendSlot(slot);
    setIsPlayingDoodles(true);
    playGentleChime(soundEnabled);
    onToast(
      drawKind === "car"
        ? "Beep beep! Drag your car for a ride!"
        : drawKind === "fly"
          ? "Whoosh! Drag your flyer across the sky!"
          : doodleFriends.length >= 1 && slot === 2
            ? "Both friends are awake! Play together!"
            : "Your drawing woke up! Tap to play!"
    );
  };

  const handleAddSecondFriend = () => {
    setIsPlayingDoodles(false);
    setEditingFriendSlot(2);
    setActiveId(createDrawingId());
    clearCanvas();
    playGentleChime(soundEnabled);
    onToast("Choose Friend, Car, or Fly and draw #2!");
  };

  const handleEditFriend = (friendId) => {
    const target = doodleFriends.find((f) => f.id === friendId);
    setIsPlayingDoodles(false);
    setEditingFriendSlot(friendId);
    if (target?.bodyType) {
      kindDraftsRef.current[drawKind] = hasDrawing ? exportDataUrl() : null;
      setDrawKind(target.bodyType);
      kindDraftsRef.current[target.bodyType] = target.sourceDataUrl || null;
    }
    if (target?.sourceDataUrl) {
      loadDataUrl(target.sourceDataUrl);
      onToast(`Editing ${target.name} — tap Wake Up! when ready!`);
    }
  };

  const handleConfirmClear = () => {
    setShowClearModal(false);
    kindDraftsRef.current[drawKind] = null;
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
    kindDraftsRef.current[drawKind] = null;
    setActiveId(createDrawingId());
    setEditingFriendSlot(null);
    setIsPlayingDoodles(false);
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
    setEditingFriendSlot(null);
    setIsPlayingDoodles(false);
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
  const wakeLabel = isPlayingDoodles
    ? `Playing (${doodleFriends.length})`
    : drawKind === "car"
      ? "Wake Car!"
      : drawKind === "fly"
        ? "Wake Flyer!"
        : editingFriendSlot === 2
          ? "Wake Friend 2!"
          : "Wake Up!";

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
              disabled={!canUndo || isPlayingDoodles}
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

            {/* Pre-draw mode selector: Friend / Car / Fly */}
            <div className="draw-kind-pills" role="group" aria-label="What are you drawing?">
              {DRAW_KINDS.map((k) => (
                <button
                  key={k.id}
                  id={`btn-kind-${k.id}`}
                  type="button"
                  className={`pill-btn draw-action-btn draw-kind-btn${drawKind === k.id ? " is-kind-active" : ""}`}
                  aria-pressed={drawKind === k.id}
                  onClick={() => handleSelectDrawKind(k.id)}
                >
                  <span aria-hidden="true">{k.icon}</span>
                  <span>{k.label}</span>
                </button>
              ))}
            </div>

            <button
              id="btn-wake-doodle"
              type="button"
              className="pill-btn draw-action-btn draw-wake-btn"
              onClick={handleWakeUp}
            >
              <span aria-hidden="true">✨</span>
              <span>{wakeLabel}</span>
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
            {editingFriendSlot && !isPlayingDoodles
              ? `Drawing ${drawKind === "car" ? "Car" : drawKind === "fly" ? "Flyer" : "Friend"} ${editingFriendSlot}`
              : hasDrawing
                ? savedNotice
                  ? "✓ Saved"
                  : "Auto-saved"
                : "Blank page"}
          </span>
        </div>

        <div className="canvas-frame">
          <canvas ref={canvasRef} id="draw-canvas" aria-label="Drawing board" {...canvasProps} />

          {/* Faint, non-blocking tracing guide for Car or Fly (never saved into the drawing!) */}
          {!isPlayingDoodles && drawKind === "car" && (
            <svg
              className="draw-guide-overlay"
              viewBox="0 0 400 220"
              aria-hidden="true"
            >
              <path
                d="M72 136 L98 76 Q110 56 140 56 L248 56 Q276 56 294 82 L318 118 L352 126 Q364 130 364 146 L364 160 Q364 168 352 168 L58 168 Q46 168 46 154 L46 144 Q46 136 72 136 Z"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="4"
                strokeDasharray="10 8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="118" cy="172" r="24" fill="none" stroke="#94A3B8" strokeWidth="4" strokeDasharray="8 6" />
              <circle cx="294" cy="172" r="24" fill="none" stroke="#94A3B8" strokeWidth="4" strokeDasharray="8 6" />
            </svg>
          )}

          {!isPlayingDoodles && drawKind === "fly" && (
            <svg
              className="draw-guide-overlay"
              viewBox="0 0 400 220"
              aria-hidden="true"
            >
              <path
                d="M62 120 L146 92 L248 64 Q336 44 352 80 Q360 100 322 114 L182 146 L112 164 L96 140 L62 120 Z"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="4"
                strokeDasharray="10 8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M174 88 L210 32 L246 72"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="4"
                strokeDasharray="8 6"
                strokeLinecap="round"
              />
              <path
                d="M178 140 L214 186 L248 134"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="4"
                strokeDasharray="8 6"
                strokeLinecap="round"
              />
            </svg>
          )}

          {/* Mirror symmetry guide lines (non-blocking visual cue) */}
          {mirrorMode >= 2 && <div className="mirror-guide-vertical" aria-hidden="true" />}
          {mirrorMode === 4 && <div className="mirror-guide-horizontal" aria-hidden="true" />}

          <div
            id="canvas-empty-hint"
            className={`canvas-empty-hint${hasDrawing ? " hidden-hint" : ""}`}
            aria-hidden="true"
          >
            {drawKind === "car"
              ? "Draw your car here, then tap Wake Car!"
              : drawKind === "fly"
                ? "Draw your plane or rocket here, then tap Wake Flyer!"
                : editingFriendSlot === 2
                  ? "Draw Friend 2 here, then tap Wake Friend 2!"
                  : mirrorMode > 1
                    ? "Draw on one side to see the magic reflection!"
                    : "Draw here with your finger!"}
          </div>

          {/* Scribumi-style living doodle play stage (1 or 2 editable friends + Ball, Peekaboo, Dance!) */}
          {isPlayingDoodles && doodleFriends.length > 0 && (
            <DoodlePlayStage
              friends={doodleFriends}
              soundEnabled={soundEnabled}
              onEditFriend={handleEditFriend}
              onAddFriend={handleAddSecondFriend}
              onToast={onToast}
            />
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
