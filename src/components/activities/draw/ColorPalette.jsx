import React from "react";

/**
 * Reusable touch-friendly color swatch selector.
 */
export default function ColorPalette({ colors, selectedColor, disabled = false, onSelect }) {
  return (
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
            onClick={() => onSelect(c.value)}
          />
        );
      })}
    </div>
  );
}
