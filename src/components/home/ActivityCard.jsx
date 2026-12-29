import React from "react";

/**
 * Reusable large picture button for launching an activity from the Home screen.
 */
export default function ActivityCard({ id, label, cardClassName, artClassName = "", artwork, onSelect }) {
  return (
    <button
      className={`home-card ${cardClassName}`}
      type="button"
      data-activity={id}
      onClick={() => onSelect(id)}
    >
      <div className={`home-card-art${artClassName ? ` ${artClassName}` : ""}`} aria-hidden="true">
        {artwork}
      </div>
      <span className="home-card-label">{label}</span>
    </button>
  );
}
