import React, { useEffect, useRef } from "react";
import { MusicIcon, SoundOnIcon } from "./Icons.jsx";

/**
 * Calm parent audio controls popover for volume sliders, background music, and natural voice selection.
 */
export default function AudioSettingsPopover({
  open,
  onClose,
  soundEnabled,
  masterVolume,
  onChangeMasterVolume,
  musicEnabled,
  onToggleMusic,
  musicVolume,
  onChangeMusicVolume,
  voices,
  selectedVoiceName,
  onChangeVoice,
  onTestVoice,
  speechSupported
}) {
  const popoverRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const handleOutside = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        if (!e.target.closest("#btn-audio-settings")) {
          onClose();
        }
      }
    };

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("pointerdown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("pointerdown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const voicePct = Math.round(masterVolume * 100);
  const musicPct = Math.round(musicVolume * 100);

  return (
    <div
      ref={popoverRef}
      className="audio-popover"
      role="dialog"
      aria-label="Audio and music settings"
    >
      <div className="audio-popover-header">
        <span className="audio-popover-title">Audio &amp; Music</span>
        <button type="button" className="audio-close-btn" onClick={onClose} aria-label="Close audio settings">
          Done
        </button>
      </div>

      <div className="audio-control-group">
        <div className="audio-label-row">
          <span className="audio-label">
            <SoundOnIcon className="audio-mini-icon" />
            Voice &amp; Chimes
          </span>
          <span className="audio-value">{soundEnabled ? `${voicePct}%` : "Muted"}</span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={masterVolume}
          onChange={(e) => onChangeMasterVolume(parseFloat(e.target.value))}
          className="volume-slider"
          aria-label="Voice and chimes volume"
        />
      </div>

      <div className="audio-control-group">
        <div className="audio-label-row">
          <span className="audio-label">
            <MusicIcon className="audio-mini-icon" />
            Light Music
          </span>
          <button
            type="button"
            className={`mini-toggle-btn${musicEnabled ? " active" : ""}`}
            aria-pressed={musicEnabled}
            onClick={onToggleMusic}
          >
            {musicEnabled ? "On" : "Off"}
          </button>
        </div>
        <div className="audio-slider-row">
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={musicVolume}
            disabled={!musicEnabled}
            onChange={(e) => onChangeMusicVolume(parseFloat(e.target.value))}
            className="volume-slider"
            aria-label="Background music volume"
          />
          <span className="audio-value">{musicPct}%</span>
        </div>
      </div>

      {speechSupported && (
        <div className="audio-control-group">
          <div className="audio-label-row">
            <label htmlFor="voice-select" className="audio-label">
              Voice
            </label>
            <button type="button" className="test-voice-btn" onClick={onTestVoice}>
              Test Voice
            </button>
          </div>
          {voices.length > 0 ? (
            <select
              id="voice-select"
              className="voice-select"
              value={selectedVoiceName}
              onChange={(e) => onChangeVoice(e.target.value)}
            >
              {voices.map((v) => (
                <option key={`${v.name}-${v.lang}`} value={v.name}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          ) : (
            <p className="audio-hint">Using your device&apos;s default natural voice.</p>
          )}
        </div>
      )}
    </div>
  );
}
