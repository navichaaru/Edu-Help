import React, { useEffect, useRef, useState } from "react";
import { CATEGORIES, LETTERS, SHAPES } from "../../data/learningData.js";
import { PENTATONIC, playTone } from "../../utils/audio.js";
import { PictureArt, ShapeGraphic } from "../ui/Illustration.jsx";

const PLAYGROUND_THEMES = [
  { id: "all", label: "All Mix" },
  { id: "animals", label: "Animals" },
  { id: "vehicles", label: "Vehicles" },
  { id: "fruits", label: "Fruits" },
  { id: "letters", label: "Letters" },
  { id: "shapes", label: "Shapes" }
];

const ALL_PICTURES = [
  ...CATEGORIES.animals.items,
  ...CATEGORIES.birds.items,
  ...CATEGORIES.vehicles.items,
  ...CATEGORIES.fruits.items,
  ...CATEGORIES.vegetables.items
];

const MAX_POPS = 14;

/**
 * Tap Anywhere / Smash Playground: zero-rules sensory play.
 * Any tap or keypress pops up a big colorful picture, letter, or shape with a gentle chime.
 */
export default function TapPlaygroundView({ resetToken, soundEnabled }) {
  const [theme, setTheme] = useState("all");
  const [pops, setPops] = useState([]);
  const stageRef = useRef(null);
  const nextIdRef = useRef(1);
  const noteIdxRef = useRef(0);

  useEffect(() => {
    setPops([]);
  }, [resetToken]);

  const pickItem = (forcedLetter = null) => {
    if (forcedLetter) {
      const found = LETTERS.find((l) => l.letter === forcedLetter);
      if (found) {
        return { kind: "letter", letter: found.letter, label: found.word, color: found.color, bg: found.bg };
      }
    }

    const mode =
      theme === "all"
        ? ["picture", "picture", "letter", "shape"][Math.floor(Math.random() * 4)]
        : theme === "letters"
          ? "letter"
          : theme === "shapes"
            ? "shape"
            : "picture";

    if (mode === "letter") {
      const l = LETTERS[Math.floor(Math.random() * LETTERS.length)];
      return { kind: "letter", letter: l.letter, label: l.word, color: l.color, bg: l.bg };
    }
    if (mode === "shape") {
      const s = SHAPES[Math.floor(Math.random() * SHAPES.length)];
      return { kind: "shape", shapeId: s.id, label: s.name, color: s.color, bg: s.bg };
    }

    const pool =
      theme === "animals"
        ? CATEGORIES.animals.items
        : theme === "vehicles"
          ? CATEGORIES.vehicles.items
          : theme === "fruits"
            ? CATEGORIES.fruits.items
            : ALL_PICTURES;

    const p = pool[Math.floor(Math.random() * pool.length)];
    return { kind: "picture", picture: p.picture, icon: p.icon, label: p.name, color: p.color, bg: p.bg };
  };

  const spawnAt = (xPct, yPct, forcedLetter = null) => {
    const freq = PENTATONIC[noteIdxRef.current % PENTATONIC.length];
    noteIdxRef.current += 1;
    playTone(soundEnabled, freq, 0.24, 0, 0.11);

    const payload = pickItem(forcedLetter);
    const id = nextIdRef.current;
    nextIdRef.current += 1;

    const entry = {
      id,
      xPct: Math.max(10, Math.min(90, xPct)),
      yPct: Math.max(14, Math.min(86, yPct)),
      ...payload
    };

    setPops((prev) => [...prev.slice(-(MAX_POPS - 1)), entry]);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape" || e.key === "Tab") return;
      const upper = e.key.length === 1 && /[a-z]/i.test(e.key) ? e.key.toUpperCase() : null;
      const rx = 14 + Math.random() * 72;
      const ry = 18 + Math.random() * 64;
      spawnAt(rx, ry, upper);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [theme, soundEnabled]);

  const handleStageTap = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    spawnAt(xPct, yPct);
  };

  return (
    <section id="view-playground" className="view view-playground active" aria-label="Tap Anywhere playground">
      <div className="match-theme-bar" role="tablist" aria-label="Playground mix">
        {PLAYGROUND_THEMES.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={theme === t.id}
            className={`mode-pill${theme === t.id ? " active" : ""}`}
            onClick={() => setTheme(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        ref={stageRef}
        className="playground-stage"
        role="button"
        tabIndex={0}
        aria-label="Tap anywhere on the screen to pop up cheerful pictures and sounds"
        onPointerDown={handleStageTap}
      >
        {pops.length === 0 && (
          <div className="playground-empty-hint" aria-hidden="true">
            Tap anywhere or press any key!
          </div>
        )}

        {pops.map((pop) => (
          <div
            key={pop.id}
            className="playground-pop pop-animate"
            style={{
              left: `${pop.xPct}%`,
              top: `${pop.yPct}%`,
              background: pop.bg || "#FFFFFF",
              borderColor: pop.color || "#CBD5E1"
            }}
            aria-hidden="true"
          >
            {pop.kind === "letter" ? (
              <span className="playground-letter" style={{ color: pop.color }}>
                {pop.letter}
              </span>
            ) : pop.kind === "shape" ? (
              <div className="playground-shape">
                <ShapeGraphic shapeId={pop.shapeId} color={pop.color} />
              </div>
            ) : (
              <PictureArt picture={pop.picture} icon={pop.icon} size="md" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
