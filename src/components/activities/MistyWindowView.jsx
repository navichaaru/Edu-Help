import React, { useEffect, useRef, useState } from "react";
import { CATEGORIES } from "../../data/learningData.js";
import { playCelebration, playGentleChime, playTone } from "../../utils/audio.js";
import { PictureArt } from "../ui/Illustration.jsx";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const MISTY_POOL = [
  ...CATEGORIES.animals.items,
  ...CATEGORIES.birds.items,
  ...CATEGORIES.vehicles.items,
  ...CATEGORIES.fruits.items,
  ...CATEGORIES.vegetables.items
];

/**
 * Misty Window: toddlers wipe away soft foggy mist with their finger
 * to uncover a hidden animal, vehicle, bird, fruit, or vegetable.
 */
export default function MistyWindowView({ resetToken, soundEnabled, onSpeak }) {
  const bagRef = useRef([]);
  const canvasRef = useRef(null);
  const frameRef = useRef(null);
  const wipingRef = useRef(false);
  const lastPosRef = useRef(null);
  const clearedCellsRef = useRef(new Set());
  const soundTickRef = useRef(0);

  const drawNextItem = () => {
    if (bagRef.current.length === 0) {
      bagRef.current = shuffle(MISTY_POOL);
    }
    return bagRef.current.shift();
  };

  const [item, setItem] = useState(() => drawNextItem());
  const [revealed, setRevealed] = useState(false);

  const paintMist = () => {
    const canvas = canvasRef.current;
    const frame = frameRef.current;
    if (!canvas || !frame) return;

    const rect = frame.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.floor(rect.width));
    const height = Math.max(1, Math.floor(rect.height));

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";

    // Soft frosted window gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "rgba(218, 236, 248, 0.98)");
    grad.addColorStop(0.5, "rgba(236, 245, 252, 0.97)");
    grad.addColorStop(1, "rgba(210, 232, 246, 0.98)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle frosty clouds & droplets
    ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
    for (let i = 0; i < 18; i += 1) {
      const cx = ((i * 97) % width);
      const cy = ((i * 61) % height);
      const r = 34 + (i % 4) * 18;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "rgba(150, 192, 222, 0.35)";
    for (let i = 0; i < 24; i += 1) {
      const dx = ((i * 73 + 29) % width);
      const dy = ((i * 89 + 17) % height);
      ctx.beginPath();
      ctx.arc(dx, dy, 4 + (i % 3) * 2, 0, Math.PI * 2);
      ctx.fill();
    }

    clearedCellsRef.current = new Set();
  };

  const startNewWindow = (announce = false) => {
    const next = drawNextItem();
    setItem(next);
    setRevealed(false);
    wipingRef.current = false;
    lastPosRef.current = null;
    if (announce) {
      playGentleChime(soundEnabled);
      onSpeak("Wipe the misty window to find a friend!", "Wipe the mist!");
    }
  };

  useEffect(() => {
    bagRef.current = [];
    startNewWindow(false);
  }, [resetToken]);

  useEffect(() => {
    if (!revealed) {
      paintMist();
    }
    const handleResize = () => {
      if (!revealed) paintMist();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [item, revealed]);

  const wipeAt = (clientX, clientY) => {
    if (revealed) return;
    const canvas = canvasRef.current;
    const frame = frameRef.current;
    if (!canvas || !frame) return;

    const rect = frame.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ctx = canvas.getContext("2d");
    const brushRadius = Math.max(38, Math.min(rect.width, rect.height) * 0.12);

    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = brushRadius * 2;

    if (lastPosRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, brushRadius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPosRef.current = { x, y };

    // Soft sparkle sound occasionally while wiping
    const now = performance.now();
    if (now - soundTickRef.current > 240) {
      soundTickRef.current = now;
      playTone(soundEnabled, 520 + (Math.round(x + y) % 240), 0.08, 0, 0.04);
    }

    // Track coverage in central 6x6 grid (where the picture sits)
    const gx = Math.floor((x / rect.width) * 6);
    const gy = Math.floor((y / rect.height) * 6);
    if (gx >= 1 && gx <= 4 && gy >= 1 && gy <= 4) {
      clearedCellsRef.current.add(`${gx},${gy}`);
    }

    // 16 center cells; reveal once 9+ center cells are wiped
    if (clearedCellsRef.current.size >= 9) {
      setRevealed(true);
      wipingRef.current = false;
      playCelebration(soundEnabled);
      onSpeak(`Peekaboo! You found the ${item.name}! ${item.spoken}`, `You found the ${item.name}!`);
    }
  };

  return (
    <section id="view-misty" className="view view-misty active" aria-label="Misty Window game">
      <div className="misty-header">
        <h2 className="game-prompt">
          {revealed ? `Peekaboo! It’s the ${item.name}!` : "Wipe the window to find a friend!"}
        </h2>
      </div>

      <div
        ref={frameRef}
        className={`misty-window-frame${revealed ? " is-revealed pop-animate" : ""}`}
        style={{ background: item.bg, borderColor: revealed ? item.color : "#B5D6EC" }}
        onPointerDown={(e) => {
          if (revealed) {
            playGentleChime(soundEnabled);
            onSpeak(item.spoken, item.name);
            return;
          }
          wipingRef.current = true;
          lastPosRef.current = null;
          e.currentTarget.setPointerCapture?.(e.pointerId);
          wipeAt(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (!wipingRef.current || revealed) return;
          wipeAt(e.clientX, e.clientY);
        }}
        onPointerUp={() => {
          wipingRef.current = false;
          lastPosRef.current = null;
        }}
        onPointerCancel={() => {
          wipingRef.current = false;
          lastPosRef.current = null;
        }}
      >
        <div className="misty-hidden-content">
          <PictureArt picture={item.picture} icon={item.icon} size="lg" />
          <span className="misty-item-name" style={{ color: item.color }}>
            {item.name}
          </span>
        </div>

        {!revealed && (
          <canvas
            ref={canvasRef}
            className="misty-canvas"
            aria-label="Foggy window surface. Rub to wipe away the mist."
          />
        )}
      </div>

      <div className="misty-footer">
        {revealed ? (
          <button
            type="button"
            className="play-again-btn pop-animate"
            onClick={() => startNewWindow(true)}
          >
            Next Window
          </button>
        ) : (
          <button
            type="button"
            className="pill-btn"
            onClick={() => {
              setRevealed(true);
              playCelebration(soundEnabled);
              onSpeak(`Peekaboo! It's the ${item.name}!`, `It's the ${item.name}!`);
            }}
          >
            Reveal
          </button>
        )}
      </div>
    </section>
  );
}
