import React from "react";

const DEFAULT_TABS = [
  { id: "learn", label: "Learn" },
  { id: "game", label: "Play Game" }
];

/**
 * Reusable Learn / Play Game mode toggle shared across learning modules.
 * Supports 2 or more custom tabs via the `tabs` prop.
 */
export default function ModeToggle({ mode, onChange, tabs = DEFAULT_TABS }) {
  return (
    <div className="mode-toggle" role="tablist" aria-label="Activity mode">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={mode === tab.id}
          className={`mode-pill${mode === tab.id ? " active" : ""}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
