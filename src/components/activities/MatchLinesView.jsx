import React, { useEffect, useRef, useState } from "react";
import { CATEGORIES, LETTERS, NUMBERS, SHAPES } from "../../data/learningData.js";
import { playCelebration, playGentleChime, playTone } from "../../utils/audio.js";
import { PictureArt, ShapeGraphic, SvgIcon } from "../ui/Illustration.jsx";

const THEMES = [
  { id: "pictures", label: "Pictures" },
  { id: "letters", label: "Letters" },
  { id: "shapes", label: "Shapes" },
  { id: "numbers", label: "Numbers" }
];

const LINE_COLORS = ["#E65F5C", "#3B82C4", "#3E9C67"];

function buildPairs(themeId) {
  if (themeId === "letters") {
    return [...LETTERS]
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((l) => ({
        id: l.letter,
        color: l.color,
        spoken: `${l.letter} matches ${l.word}!`,
        left: { type: "text", text: l.letter, color: l.color, label: `Letter ${l.letter}` },
        right: { type: "icon", icon: l.icon, label: l.word }
      }));
  }

  if (themeId === "shapes") {
    return [...SHAPES]
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((s) => ({
        id: s.id,
        color: s.color,
        spoken: `${s.name} matches ${s.examples[0].label}!`,
        left: { type: "shape", shapeId: s.id, color: s.color, label: s.name },
        right: { type: "icon", icon: s.examples[0].icon, label: s.examples[0].label }
      }));
  }

  if (themeId === "numbers") {
    return NUMBERS.slice(0, 5)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((n) => ({
        id: String(n.value),
        color: n.color,
        spoken: `${n.word} matches ${n.value} ${n.value === 1 ? n.singular : n.plural}!`,
        left: { type: "text", text: String(n.value), color: n.color, label: n.word },
        right: { type: "count", count: n.value, icon: n.item, label: `${n.word} ${n.value === 1 ? n.singular : n.plural}` }
      }));
  }

  const pool = [
    ...CATEGORIES.animals.items,
    ...CATEGORIES.vehicles.items,
    ...CATEGORIES.fruits.items,
    ...CATEGORIES.birds.items,
    ...CATEGORIES.vegetables.items
  ];
  return pool
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map((it) => ({
      id: it.id,
      color: it.color,
      spoken: `${it.name} matches ${it.name}!`,
      left: { type: "picture", picture: it.picture, icon: it.icon, label: it.name },
      right: { type: "picture", picture: it.picture, icon: it.icon, label: it.name }
    }));
}

function createRound(themeId) {
  const pairs = buildPairs(themeId);
  const rightOrder = [...pairs].sort(() => Math.random() - 0.5);
  if (rightOrder.every((p, idx) => p.id === pairs[idx].id) && rightOrder.length > 1) {
    [rightOrder[0], rightOrder[1]] = [rightOrder[1], rightOrder[0]];
  }
  return { left: pairs, right: rightOrder };
}

function renderNodeContent(node) {
  if (node.type === "text") {
    return (
      <span className="match-big-text" style={{ color: node.color }}>
        {node.text}
      </span>
    );
  }
  if (node.type === "shape") {
    return (
      <div className="match-node-art">
        <ShapeGraphic shapeId={node.shapeId} color={node.color} />
      </div>
    );
  }
  if (node.type === "count") {
    return (
      <div className="match-count-cluster" aria-label={node.label}>
        {Array.from({ length: node.count }, (_, i) => (
          <span key={i} className="match-mini-icon">
            <SvgIcon name={node.icon} />
          </span>
        ))}
      </div>
    );
  }
  if (node.type === "picture") {
    return (
      <div className="match-node-art">
        <PictureArt picture={node.picture} icon={node.icon} size="md" />
      </div>
    );
  }
  return (
    <div className="match-node-art">
      <SvgIcon name={node.icon} />
    </div>
  );
}

/**
 * Cross-Matching Game: draw colorful lines between matching items on the left and right!
 * Supports dragging lines with finger/stylus/mouse + tap-left-then-tap-right fallback.
 */
export default function MatchLinesView({ resetToken, soundEnabled, onSpeak }) {
  const [themeId, setThemeId] = useState("pictures");
  const [round, setRound] = useState(() => createRound("pictures"));
  const [matchedIds, setMatchedIds] = useState([]);
  const [activeDrag, setActiveDrag] = useState(null);
  const [selectedLeftId, setSelectedLeftId] = useState(null);
  const [lineCoords, setLineCoords] = useState([]);

  const boardRef = useRef(null);
  const nodeRefs = useRef({});

  const resetRound = (nextTheme = themeId) => {
    setRound(createRound(nextTheme));
    setMatchedIds([]);
    setActiveDrag(null);
    setSelectedLeftId(null);
  };

  useEffect(() => {
    resetRound(themeId);
  }, [themeId, resetToken]);

  const getAnchorCenter = (side, id) => {
    const board = boardRef.current;
    const node = nodeRefs.current[`${side}-${id}`];
    if (!board || !node) return null;
    const bRect = board.getBoundingClientRect();
    const nRect = node.getBoundingClientRect();
    return {
      x: (side === "left" ? nRect.right - 8 : nRect.left + 8) - bRect.left,
      y: nRect.top + nRect.height / 2 - bRect.top
    };
  };

  useEffect(() => {
    const computeLines = () => {
      const coords = matchedIds
        .map((id, idx) => {
          const p1 = getAnchorCenter("left", id);
          const p2 = getAnchorCenter("right", id);
          if (!p1 || !p2) return null;
          return { id, x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, color: LINE_COLORS[idx % LINE_COLORS.length] };
        })
        .filter(Boolean);
      setLineCoords(coords);
    };

    const raf = requestAnimationFrame(computeLines);
    window.addEventListener("resize", computeLines);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", computeLines);
    };
  }, [matchedIds, round]);

  const lockMatch = (id) => {
    if (matchedIds.includes(id)) return;
    const pair = round.left.find((p) => p.id === id);
    const next = [...matchedIds, id];
    setMatchedIds(next);
    setSelectedLeftId(null);

    if (next.length === round.left.length) {
      playCelebration(soundEnabled);
      onSpeak(`${pair?.spoken || "Great match!"} You matched them all!`, "All matched!");
    } else {
      playGentleChime(soundEnabled);
      onSpeak(pair?.spoken || "Great match!", pair?.spoken || "Match!");
    }
  };

  useEffect(() => {
    if (!activeDrag) return;

    const handleMove = (e) => {
      e.preventDefault();
      const bRect = boardRef.current?.getBoundingClientRect();
      if (!bRect) return;
      setActiveDrag((prev) =>
        prev ? { ...prev, currX: e.clientX - bRect.left, currY: e.clientY - bRect.top } : null
      );
    };

    const handleUp = (e) => {
      const targetSide = activeDrag.side === "left" ? "right" : "left";
      const targetEl = nodeRefs.current[`${targetSide}-${activeDrag.id}`];
      let matched = false;

      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        const pad = 26;
        if (
          e.clientX >= rect.left - pad &&
          e.clientX <= rect.right + pad &&
          e.clientY >= rect.top - pad &&
          e.clientY <= rect.bottom + pad
        ) {
          matched = true;
        }
      }

      setActiveDrag(null);
      if (matched) {
        lockMatch(activeDrag.id);
      } else {
        playTone(soundEnabled, 380, 0.1, 0, 0.06);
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
  }, [activeDrag, matchedIds, round, soundEnabled]);

  const handleNodePointerDown = (e, side, id, idx) => {
    if (matchedIds.includes(id)) return;
    e.preventDefault();
    const anchor = getAnchorCenter(side, id);
    if (!anchor) return;
    if (side === "left") setSelectedLeftId(id);
    playTone(soundEnabled, 523.25, 0.09, 0, 0.08);
    setActiveDrag({
      side,
      id,
      startX: anchor.x,
      startY: anchor.y,
      currX: anchor.x,
      currY: anchor.y,
      color: LINE_COLORS[idx % LINE_COLORS.length]
    });
  };

  const handleRightTapFallback = (id) => {
    if (matchedIds.includes(id) || !selectedLeftId) return;
    if (selectedLeftId === id) {
      lockMatch(id);
    } else {
      playTone(soundEnabled, 380, 0.1, 0, 0.06);
    }
  };

  const allDone = matchedIds.length === round.left.length;

  return (
    <section id="view-match" className="view view-match active" aria-label="Cross matching game">
      <div className="match-theme-bar" role="tablist" aria-label="Matching theme">
        {THEMES.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={themeId === t.id}
            className={`mode-pill${themeId === t.id ? " active" : ""}`}
            onClick={() => {
              setThemeId(t.id);
              playTone(soundEnabled, 587.33, 0.1, 0, 0.08);
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <p className="game-prompt">
        {allDone ? "Awesome! You connected every match!" : "Draw a line to connect the matching pictures!"}
      </p>

      <div ref={boardRef} className="match-board">
        <svg className="match-svg-overlay" aria-hidden="true">
          {lineCoords.map((l) => (
            <line
              key={l.id}
              x1={l.x1}
              y1={l.y1}
              x2={l.x2}
              y2={l.y2}
              stroke={l.color}
              strokeWidth="10"
              strokeLinecap="round"
            />
          ))}
          {activeDrag && (
            <line
              x1={activeDrag.startX}
              y1={activeDrag.startY}
              x2={activeDrag.currX}
              y2={activeDrag.currY}
              stroke={activeDrag.color}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray="14 10"
            />
          )}
        </svg>

        <div className="match-column">
          {round.left.map((pair, idx) => {
            const matched = matchedIds.includes(pair.id);
            const selected = selectedLeftId === pair.id && !matched;
            return (
              <div
                key={`left-${pair.id}`}
                ref={(el) => (nodeRefs.current[`left-${pair.id}`] = el)}
                role="button"
                tabIndex={0}
                aria-label={pair.left.label}
                className={`match-card${matched ? " matched pop-animate" : ""}${selected ? " selected" : ""}`}
                onPointerDown={(e) => handleNodePointerDown(e, "left", pair.id, idx)}
              >
                {renderNodeContent(pair.left)}
                <span className="match-dot match-dot-right" aria-hidden="true" />
              </div>
            );
          })}
        </div>

        <div className="match-column">
          {round.right.map((pair, idx) => {
            const matched = matchedIds.includes(pair.id);
            return (
              <div
                key={`right-${pair.id}`}
                ref={(el) => (nodeRefs.current[`right-${pair.id}`] = el)}
                role="button"
                tabIndex={0}
                aria-label={pair.right.label}
                className={`match-card${matched ? " matched pop-animate" : ""}`}
                onPointerDown={(e) => handleNodePointerDown(e, "right", pair.id, idx)}
                onClick={() => handleRightTapFallback(pair.id)}
              >
                <span className="match-dot match-dot-left" aria-hidden="true" />
                {renderNodeContent(pair.right)}
              </div>
            );
          })}
        </div>
      </div>

      {allDone && (
        <button
          type="button"
          className="play-again-btn pop-animate"
          onClick={() => {
            resetRound(themeId);
            playGentleChime(soundEnabled);
          }}
        >
          Play Again
        </button>
      )}
    </section>
  );
}
