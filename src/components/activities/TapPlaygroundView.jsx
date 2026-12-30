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

const STAR_COLORS = ["#FFD13B", "#FF8FA3", "#60A5FA", "#4ADE80", "#C084FC", "#FB923C", "#FDE047"];
const MAX_POPS = 14;
const MAX_STARS = 75;

function drawStar(ctx, cx, cy, outerR, innerR, points, rotation) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = rotation + (i * Math.PI) / points;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

/**
 * Tap Anywhere / Smash Playground: zero-rules sensory play.
 * - Whole-screen star sparkle trail follows mouse movement and finger swipes (like TinyFingers).
 * - Any tap or keypress pops up a big colorful picture, letter, or shape with a gentle chime.
 */
export default function TapPlaygroundView({ resetToken, soundEnabled }) {
  const [theme, setTheme] = useState("all");
  const [pops, setPops] = useState([]);

  const stageRef = useRef(null);
  const starCanvasRef = useRef(null);
  const starsRef = useRef([]);
  const lastSpawnRef = useRef({ x: 0, y: 0, t: 0 });
  const rafRef = useRef(null);
  const nextIdRef = useRef(1);
  const noteIdxRef = useRef(0);

  useEffect(() => {
    setPops([]);
    starsRef.current = [];
  }, [resetToken]);

  // Size and animate the whole-screen star sparkle canvas at 60fps.
  useEffect(() => {
    const canvas = starCanvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const list = starsRef.current;
      for (let i = list.length - 1; i >= 0; i -= 1) {
        const s = list[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.025; // gentle float drift
        s.rot += s.vRot;
        s.life -= s.decay;

        if (s.life <= 0) {
          list.splice(i, 1);
          continue;
        }

        const scale = 0.65 + s.life * 0.55;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, s.life));
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 10;
        drawStar(ctx, s.x, s.y, s.size * scale, s.size * 0.42 * scale, s.points, s.rot);
        ctx.restore();
      }

      rafRef.current = window.requestAnimationFrame(render);
    };

    rafRef.current = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const spawnStars = (clientX, clientY, count = 2, burst = false) => {
    const list = starsRef.current;
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? 1.4 + Math.random() * 2.8 : 0.4 + Math.random() * 1.1;
      list.push({
        x: clientX + (Math.random() - 0.5) * 14,
        y: clientY + (Math.random() - 0.5) * 14,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (burst ? 0.8 : 0.3),
        size: burst ? 10 + Math.random() * 9 : 7 + Math.random() * 7,
        points: Math.random() > 0.45 ? 5 : 4,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.1,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        life: 1,
        decay: burst ? 0.02 + Math.random() * 0.014 : 0.022 + Math.random() * 0.015
      });
    }
    if (list.length > MAX_STARS) {
      list.splice(0, list.length - MAX_STARS);
    }
  };

  // Follow mouse pointer and touch swipes anywhere across the entire screen.
  useEffect(() => {
    const handlePointerMove = (e) => {
      const now = performance.now();
      const dx = e.clientX - lastSpawnRef.current.x;
      const dy = e.clientY - lastSpawnRef.current.y;
      const dist = Math.hypot(dx, dy);
      if (now - lastSpawnRef.current.t < 24 && dist < 14) return;
      lastSpawnRef.current = { x: e.clientX, y: e.clientY, t: now };
      spawnStars(e.clientX, e.clientY, dist > 26 ? 3 : 2, false);
    };

    const handleTouchMove = (e) => {
      for (let i = 0; i < e.touches.length; i += 1) {
        const t = e.touches[i];
        spawnStars(t.clientX, t.clientY, 2, false);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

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

  const spawnAt = (xPct, yPct, forcedLetter = null, clientX = null, clientY = null) => {
    const freq = PENTATONIC[noteIdxRef.current % PENTATONIC.length];
    noteIdxRef.current += 1;
    playTone(soundEnabled, freq, 0.24, 0, 0.11);

    if (clientX !== null && clientY !== null) {
      spawnStars(clientX, clientY, 8, true);
    } else {
      spawnStars((xPct / 100) * window.innerWidth, (yPct / 100) * window.innerHeight, 8, true);
    }

    const payload = pickItem(forcedLetter);
    const id = nextIdRef.current;
    nextIdRef.current += 1;

    const entry = {
      id,
      xPct: Math.max(8, Math.min(92, xPct)),
      yPct: Math.max(12, Math.min(88, yPct)),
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
    spawnAt(xPct, yPct, null, e.clientX, e.clientY);
  };

  return (
    <section id="view-playground" className="view view-playground active" aria-label="Tap Anywhere playground">
      <canvas ref={starCanvasRef} className="playground-star-overlay" aria-hidden="true" />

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
        className="playground-stage playground-stage-full"
        role="button"
        tabIndex={0}
        aria-label="Tap anywhere or swipe to make sparkling stars, pictures, and sounds"
        onPointerDown={handleStageTap}
      >
        {pops.length === 0 && (
          <div className="playground-empty-hint" aria-hidden="true">
            Tap anywhere, swipe for stars, or press any key!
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
