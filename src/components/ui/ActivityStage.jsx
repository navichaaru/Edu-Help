import React from "react";
import { ChevronIcon } from "./Icons.jsx";

/**
 * Reusable activity layout shell with Prev/Next navigation buttons,
 * main spotlight stage, and bottom browser bar.
 */
export default function ActivityStage({
  id,
  className = "",
  ariaLabel,
  prevId,
  nextId,
  prevLabel,
  nextLabel,
  onPrev,
  onNext,
  bottomBar,
  children
}) {
  return (
    <section id={id} className={`view ${className} active`} aria-label={ariaLabel}>
      <div className="activity-stage">
        <button
          id={prevId}
          className="nav-circle-btn"
          type="button"
          aria-label={prevLabel}
          onClick={onPrev}
        >
          <ChevronIcon direction="left" />
        </button>

        {children}

        <button
          id={nextId}
          className="nav-circle-btn"
          type="button"
          aria-label={nextLabel}
          onClick={onNext}
        >
          <ChevronIcon direction="right" />
        </button>
      </div>

      {bottomBar && <div className="browser-bar-wrap">{bottomBar}</div>}
    </section>
  );
}
