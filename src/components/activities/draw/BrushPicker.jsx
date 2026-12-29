import React from "react";

/**
 * Reusable visual brush size picker.
 */
export default function BrushPicker({ sizes, selectedSize, onSelect }) {
  return (
    <div id="brush-sizes" className="brush-sizes" role="group" aria-label="Brush size">
      {sizes.map((b) => {
        const active = selectedSize === b.size;
        const dotSize = Math.max(10, Math.min(28, Math.round(b.size * 0.78)));
        return (
          <button
            key={b.id}
            type="button"
            className={`brush-btn${active ? " active" : ""}`}
            aria-label={`${b.label} brush`}
            aria-pressed={active}
            onClick={() => onSelect(b.size)}
          >
            <span className="brush-dot" style={{ width: `${dotSize}px`, height: `${dotSize}px` }} />
          </button>
        );
      })}
    </div>
  );
}
