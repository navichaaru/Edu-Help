import React, { useState } from "react";
import {
  HomeIcon,
  MusicIcon,
  ResetIcon,
  SlidersIcon,
  SoundOffIcon,
  SoundOnIcon
} from "../ui/Icons.jsx";
import AudioSettingsPopover from "../ui/AudioSettingsPopover.jsx";

export default function TopBar({
  title,
  showActivityControls,
  soundEnabled,
  speechSupported,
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
  onGoHome,
  onToggleSound,
  onReset
}) {
  const [audioMenuOpen, setAudioMenuOpen] = useState(false);

  const soundLabel = !soundEnabled
    ? "Muted"
    : speechSupported
      ? "Sound"
      : "Chimes";

  return (
    <header className="top-bar" aria-label="App controls">
      <div className="top-bar-left">
        {showActivityControls ? (
          <button
            id="btn-home"
            className="pill-btn home-btn"
            type="button"
            aria-label="Go to Home screen"
            onClick={onGoHome}
          >
            <HomeIcon className="btn-icon" />
            <span>Home</span>
          </button>
        ) : (
          <div id="brand-mark" className="brand-mark">
            <img src="./favicon.svg" alt="" className="brand-logo" width="36" height="36" />
            <span className="brand-title">edu-help</span>
          </div>
        )}
      </div>

      {showActivityControls && (
        <h1 id="activity-heading" className="activity-heading">
          {title}
        </h1>
      )}

      <div className="top-bar-right">
        <button
          id="btn-music"
          className="pill-btn music-btn"
          type="button"
          aria-pressed={musicEnabled}
          aria-label="Toggle light background music"
          onClick={onToggleMusic}
        >
          <MusicIcon className="btn-icon" />
          <span className="btn-text-hide-xs">{musicEnabled ? "Music On" : "Music Off"}</span>
        </button>

        <button
          id="btn-sound"
          className="pill-btn sound-btn"
          type="button"
          aria-pressed={soundEnabled}
          aria-label="Toggle voice and chimes"
          onClick={onToggleSound}
        >
          {soundEnabled ? <SoundOnIcon className="btn-icon" /> : <SoundOffIcon className="btn-icon" />}
          <span id="sound-label" className="btn-text-hide-xs">{soundLabel}</span>
        </button>

        <div className="audio-popover-wrap">
          <button
            id="btn-audio-settings"
            className={`pill-btn audio-settings-btn${audioMenuOpen ? " active" : ""}`}
            type="button"
            aria-expanded={audioMenuOpen}
            aria-label="Volume and voice settings"
            onClick={() => setAudioMenuOpen((prev) => !prev)}
          >
            <SlidersIcon className="btn-icon" />
            <span className="btn-text-hide-sm">Volume</span>
          </button>

          <AudioSettingsPopover
            open={audioMenuOpen}
            onClose={() => setAudioMenuOpen(false)}
            soundEnabled={soundEnabled}
            masterVolume={masterVolume}
            onChangeMasterVolume={onChangeMasterVolume}
            musicEnabled={musicEnabled}
            onToggleMusic={onToggleMusic}
            musicVolume={musicVolume}
            onChangeMusicVolume={onChangeMusicVolume}
            voices={voices}
            selectedVoiceName={selectedVoiceName}
            onChangeVoice={onChangeVoice}
            onTestVoice={onTestVoice}
            speechSupported={speechSupported}
          />
        </div>

        {showActivityControls && (
          <button
            id="btn-reset"
            className="pill-btn reset-btn"
            type="button"
            aria-label="Reset current activity"
            onClick={onReset}
          >
            <ResetIcon className="btn-icon" />
            <span className="btn-text-hide-xs">Reset</span>
          </button>
        )}
      </div>
    </header>
  );
}
