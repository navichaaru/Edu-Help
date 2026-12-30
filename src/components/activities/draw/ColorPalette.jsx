import React, { useEffect, useRef, useState } from "react";

function hslToHex(h, s, l) {
  const sNorm = s / 100;
  const lNorm = l / 100;
  const k = (n) => (n + h / 30) % 12;
  const a = sNorm * Math.min(lNorm, 1 - lNorm);
  const f = (n) => lNorm - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const toHex = (v) =>
    Math.round(v * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`.toUpperCase();
}

/**
 * Touch-friendly color swatch selector with a built-in interactive HSL Color Wheel.
 */
export default function ColorPalette({ colors, selectedColor, disabled = false, onSelect }) {
  const [wheelOpen, setWheelOpen] = useState(false);
  const [customColor, setCustomColor] = useState(selectedColor || "#FF5E7E");
  const [brightness, setBrightness] = useState(52);
  const wheelCanvasRef = useRef(null);
  const popoverRef = useRef(null);
  const pickingRef = useRef(false);

  const isPresetSelected = colors.some((c) => c.value.toLowerCase() === (selectedColor || "").toLowerCase());
  const customActive = !disabled && !isPresetSelected;

  // Draw the interactive HSL color wheel on a crisp high-DPI canvas.
  useEffect(() => {
    if (!wheelOpen) return;
    const canvas = wheelCanvasRef.current;
    if (!canvas) return;
    const size = 200;
    const radius = size / 2;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;

    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    for (let angle = 0; angle < 360; angle += 1) {
      const start = ((angle - 1) * Math.PI) / 180;
      const end = ((angle + 1) * Math.PI) / 180;
      const grad = ctx.createRadialGradient(radius, radius, 0, radius, radius, radius);
      grad.addColorStop(0, `hsl(${angle}, 0%, ${Math.min(96, brightness + 28)}%)`);
      grad.addColorStop(1, `hsl(${angle}, 95%, ${brightness}%)`);
      ctx.beginPath();
      ctx.moveTo(radius, radius);
      ctx.arc(radius, radius, radius, start, end);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
    }
  }, [wheelOpen, brightness]);

  useEffect(() => {
    if (!wheelOpen) return undefined;
    const handleOutside = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        if (!e.target.closest("#btn-custom-color-wheel")) {
          setWheelOpen(false);
        }
      }
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setWheelOpen(false);
    };
    window.addEventListener("pointerdown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("pointerdown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [wheelOpen]);

  const pickAt = (clientX, clientY) => {
    const canvas = wheelCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const radius = rect.width / 2;
    const dx = clientX - (rect.left + radius);
    const dy = clientY - (rect.top + radius);
    const dist = Math.min(radius, Math.hypot(dx, dy));
    const angle = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
    const sat = Math.round((dist / radius) * 95);
    const light = Math.round(brightness + (1 - dist / radius) * 28);
    const hex = hslToHex(angle, sat, Math.min(96, light));
    setCustomColor(hex);
    onSelect(hex);
  };

  return (
    <div className="color-palette-wrap">
      <div id="color-swatches" className="color-swatches" role="group" aria-label="Colors">
        {colors.map((c) => {
          const active = !disabled && selectedColor === c.value;
          return (
            <button
              key={c.name}
              type="button"
              className={`swatch-btn${active ? " active" : ""}`}
              style={{ background: c.value }}
              aria-label={c.name}
              aria-pressed={active}
              onClick={() => {
                setWheelOpen(false);
                onSelect(c.value);
              }}
            />
          );
        })}

        <button
          id="btn-custom-color-wheel"
          type="button"
          className={`swatch-btn swatch-wheel-btn${customActive ? " active" : ""}`}
          style={customActive ? { background: selectedColor } : undefined}
          aria-label="Custom color wheel"
          aria-expanded={wheelOpen}
          title="Pick any color"
          onClick={() => setWheelOpen((prev) => !prev)}
        >
          <span aria-hidden="true">+</span>
        </button>
      </div>

      {wheelOpen && (
        <div
          ref={popoverRef}
          className="color-wheel-popover"
          role="dialog"
          aria-label="Custom color wheel"
        >
          <div className="color-wheel-header">
            <span className="color-wheel-title">Pick a Color</span>
            <span
              className="color-wheel-preview"
              style={{ background: customColor }}
              aria-label={`Selected color ${customColor}`}
            />
          </div>

          <canvas
            ref={wheelCanvasRef}
            className="color-wheel-canvas"
            aria-label="Color wheel. Tap or drag to choose a custom color."
            onPointerDown={(e) => {
              pickingRef.current = true;
              e.currentTarget.setPointerCapture?.(e.pointerId);
              pickAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!pickingRef.current) return;
              pickAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              pickingRef.current = false;
            }}
            onPointerCancel={() => {
              pickingRef.current = false;
            }}
          />

          <div className="color-wheel-slider-row">
            <span className="color-wheel-slider-label">Shade</span>
            <input
              type="range"
              min="28"
              max="70"
              value={brightness}
              className="volume-slider"
              aria-label="Color brightness"
              onChange={(e) => setBrightness(parseInt(e.target.value, 10))}
            />
          </div>

          <div className="color-wheel-footer">
            <label className="color-wheel-native-wrap">
              <span>More</span>
              <input
                type="color"
                value={customColor}
                className="color-wheel-native-input"
                aria-label="System color picker"
                onChange={(e) => {
                  const hex = e.target.value.toUpperCase();
                  setCustomColor(hex);
                  onSelect(hex);
                }}
              />
            </label>
            <button
              type="button"
              className="audio-close-btn"
              onClick={() => setWheelOpen(false)}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
