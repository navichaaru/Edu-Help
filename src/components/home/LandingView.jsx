import React from "react";

const HIGHLIGHTS = [
  {
    icon: "✨",
    title: "Calm, gentle pacing",
    text: "No timers, no noisy pop-ups, and no penalties — just warm voice guidance and cheerful feedback."
  },
  {
    icon: "👆",
    title: "Made for little hands",
    text: "Big touch targets, pinch-to-zoom protection, and smooth drag or tap play on tablets and laptops."
  },
  {
    icon: "🔒",
    title: "Parents stay in control",
    text: "5-second hold lock on Home, volume and voice controls, Reduce Motion, and 100% offline play."
  }
];

const SHOWCASE_ITEMS = [
  { id: "playground", emoji: "✨", title: "Tap Anywhere", desc: "Whole-screen star sparkles, pictures & chimes.", tint: "#FFF8DC" },
  { id: "letters", emoji: "🔤", title: "Letters A–Z", desc: "Phonics, pictures, and tap-to-hear cards.", tint: "#FFEAE8" },
  { id: "numbers", emoji: "🔢", title: "Numbers 1–50", desc: "Count objects, tens & ones, and number games.", tint: "#FFF6D6" },
  { id: "baskets", emoji: "🧺", title: "Basket Sorting", desc: "Sort by colors, fruits, veggies, animals & more.", tint: "#E7F7EC" },
  { id: "misty", emoji: "🌫️", title: "Misty Window", desc: "Wipe away soft fog to reveal hidden friends.", tint: "#E5F3FC" },
  { id: "peekaboo", emoji: "🏡", title: "Peekaboo House", desc: "Tap windows and doors for surprise hellos.", tint: "#FFF1E0" },
  { id: "xylophone", emoji: "🎵", title: "My First Xylophone", desc: "8 rainbow notes with guided nursery tunes.", tint: "#FCEAF3" },
  { id: "shapes", emoji: "🔺", title: "Shapes & Drag", desc: "12 shapes with real-world examples and puzzles.", tint: "#E6F6EC" }
];

const PARENT_POINTS = [
  "No ads, no accounts, no tracking",
  "Works offline once opened",
  "Pinch-zoom & pull-to-refresh blocked",
  "5-second parent hold lock to exit activities",
  "Auto-resumes if the page reloads",
  "Adjustable voice, music & Reduce Motion"
];

/**
 * Full webpage-style welcome screen inspired by TinyFingers.
 * Calm, scrollable editorial layout with direct entry into the learning world.
 */
export default function LandingView({
  onEnter,
  onEnterActivity,
  onEnterFullscreen,
  fullscreenSupported
}) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div id="view-landing" className="landing-page" aria-label="Welcome to edu-help">
      <nav className="lp-nav" aria-label="Welcome navigation">
        <div className="lp-nav-inner">
          <div className="lp-brand">
            <img src="./favicon.svg" alt="" className="lp-logo" width="38" height="38" />
            <span className="lp-brand-name">edu-help</span>
          </div>

          <div className="lp-nav-links">
            <button type="button" className="lp-nav-link" onClick={() => scrollToSection("lp-activities")}>
              Activities
            </button>
            <button type="button" className="lp-nav-link" onClick={() => scrollToSection("lp-parents")}>
              For Parents
            </button>
            <button type="button" className="lp-nav-cta" onClick={onEnter}>
              Enter World →
            </button>
          </div>
        </div>
      </nav>

      <header className="lp-hero">
        <div className="lp-hero-inner">
          <span className="lp-pill-badge">Calm · Ad-Free · 100% Offline</span>
          <h1 className="lp-hero-title">Little fingers. Big discoveries.</h1>
          <p className="lp-hero-subtitle">
            A cozy, tablet-friendly learning playground for curious toddlers — letters, numbers
            up to 50, vivid picture cards, music, and gentle sorting games designed to play
            together at your own pace.
          </p>

          <div className="lp-hero-actions">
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

          <div className="lp-hero-preview" aria-hidden="true">
            <div className="lp-preview-tile" style={{ background: "#FFF1E0" }}>
              <span>🦁</span>
              <small>Animals</small>
            </div>
            <div className="lp-preview-tile" style={{ background: "#E5F3FC" }}>
              <span>🚗</span>
              <small>Vehicles</small>
            </div>
            <div className="lp-preview-tile" style={{ background: "#E7F7EC" }}>
              <span>🧺</span>
              <small>Basket</small>
            </div>
            <div className="lp-preview-tile" style={{ background: "#FCEAF3" }}>
              <span>🎵</span>
              <small>Music</small>
            </div>
            <div className="lp-preview-tile" style={{ background: "#FFF6D6" }}>
              <span>🍎</span>
              <small>Fruits</small>
            </div>
            <div className="lp-preview-tile" style={{ background: "#F1EBFE" }}>
              <span>🏡</span>
              <small>Peekaboo</small>
            </div>
          </div>
        </div>
      </header>

      <section className="lp-section lp-highlights" aria-label="Why parents love edu-help">
        <div className="lp-highlights-grid">
          {HIGHLIGHTS.map((item) => (
            <article key={item.title} className="lp-highlight-card">
              <span className="lp-highlight-icon" aria-hidden="true">{item.icon}</span>
              <h2 className="lp-highlight-title">{item.title}</h2>
              <p className="lp-highlight-text">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="lp-activities" className="lp-section lp-activities" aria-label="Activities preview">
        <div className="lp-section-head">
          <h2 className="lp-section-title">Explore 20+ calm activities</h2>
          <p className="lp-section-sub">Tap any preview below to jump straight in, or enter the full hub.</p>
        </div>

        <div className="lp-showcase-grid">
          {SHOWCASE_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="lp-showcase-card"
              style={{ background: item.tint }}
              onClick={() => onEnterActivity(item.id)}
            >
              <span className="lp-showcase-emoji" aria-hidden="true">{item.emoji}</span>
              <h3 className="lp-showcase-title">{item.title}</h3>
              <p className="lp-showcase-desc">{item.desc}</p>
              <span className="lp-showcase-link">Play now →</span>
            </button>
          ))}
        </div>
      </section>

      <section id="lp-parents" className="lp-section lp-parents" aria-label="For parents">
        <div className="lp-parents-card">
          <div className="lp-parents-copy">
            <span className="lp-pill-badge">For parents, always</span>
            <h2 className="lp-section-title">Their little world. Your peace of mind.</h2>
            <p className="lp-section-sub">
              Hold the Home button for 5 seconds to leave an activity, tweak voice and soft
              background music in the Volume menu, or switch on Reduce Motion for quiet wind-down
              time. For extra lock on tablets, pair it with iPad Guided Access or Android Screen
              Pinning.
            </p>
          </div>

          <ul className="lp-parents-list">
            {PARENT_POINTS.map((point) => (
              <li key={point}>
                <span className="lp-check" aria-hidden="true">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="lp-footer">
        <h2 className="lp-footer-title">Ready to play &amp; learn together?</h2>
        <button type="button" className="landing-enter-btn" onClick={onEnter}>
          <span>Enter the Learning World</span>
          <span className="landing-arrow" aria-hidden="true">→</span>
        </button>
        <p className="lp-footer-note">edu-help · Gentle offline learning for toddlers</p>
      </footer>
    </div>
  );
}
