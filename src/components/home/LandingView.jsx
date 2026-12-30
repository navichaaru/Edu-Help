import React from "react";

const FLOATING_PICTURES = [
  { emoji: "🦁", label: "Lion", cls: "land-pic-1" },
  { emoji: "🚗", label: "Car", cls: "land-pic-2" },
  { emoji: "🍎", label: "Apple", cls: "land-pic-3" },
  { emoji: "🦜", label: "Parrot", cls: "land-pic-4" },
  { emoji: "🌈", label: "Rainbow", cls: "land-pic-5" },
  { emoji: "🎵", label: "Music", cls: "land-pic-6" }
];

/**
 * Warm, calm storybook welcome screen shown on first visit.
 * One tap enters the learning world (and remembers entry so reloads stay inside the app).
 */
export default function LandingView({
  onEnter,
  onEnterFullscreen,
  fullscreenSupported
}) {
  return (
    <section id="view-landing" className="view view-landing active" aria-label="Welcome to edu-help">
      <div className="landing-card">
        <div className="landing-pictures" aria-hidden="true">
          {FLOATING_PICTURES.map((item) => (
            <span key={item.label} className={`landing-pic ${item.cls}`}>
              {item.emoji}
            </span>
          ))}
        </div>

        <div className="landing-brand">
          <img src="./favicon.svg" alt="" className="landing-logo" width="64" height="64" />
          <span className="landing-badge">Calm &amp; Ad-Free</span>
        </div>

        <h1 className="landing-title">Welcome to edu-help</h1>
        <p className="landing-subtitle">
          A gentle, playful learning world for curious little fingers — letters, numbers,
          pictures, music, and cozy games, all 100% offline.
        </p>

        <div className="landing-actions">
          <button
            id="btn-enter-world"
            type="button"
            className="landing-enter-btn"
            onClick={onEnter}
          >
            <span>Enter the Learning World</span>
            <span className="landing-arrow" aria-hidden="true">→</span>
          </button>

          {fullscreenSupported && (
            <button
              type="button"
              className="landing-secondary-btn"
              onClick={onEnterFullscreen}
            >
              Enter Fullscreen &amp; Start
            </button>
          )}
        </div>

        <div className="landing-features" aria-label="Parent highlights">
          <span className="landing-chip">No Ads · 100% Offline</span>
          <span className="landing-chip">5s Parent Hold Lock</span>
          <span className="landing-chip">20+ Calm Activities</span>
        </div>
      </div>
    </section>
  );
}
