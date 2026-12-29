import React from "react";

/**
 * Reusable Learn / Play Game mode toggle shared across learning modules.
 */
export default function ModeToggle({ mode, onChange }) {
  return (
    <div className="mode-toggle" role="tablist" aria-label="Activity mode">
      <button
        type="button"
        role="tab"
        aria-selected={mode === "learn"}
        className={`mode-pill${mode === "learn" ? " active" : ""}`}
        onClick={() => onChange("learn")}
      >
        Learn
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === "game"}
        className={`mode-pill${mode === "game" ? " active" : ""}`}
        onClick={() => onChange("game")}
      >
        Play Game
      </button>
    </div>
  );
}
