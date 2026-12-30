import React, { useEffect, useRef, useState } from "react";
import {
  HomeIcon,
  MusicIcon,
  ResetIcon,
  SlidersIcon,
  SoundOffIcon,
  SoundOnIcon
} from "../ui/Icons.jsx";
import AudioSettingsPopover from "../ui/AudioSettingsPopover.jsx";

const HOME_HOLD_MS = 2000;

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
  parentLockEnabled,
  onToggleParentLock,
  reduceMotion,
  onToggleReduceMotion,
  fullscreenSupported,
  isFullscreen,
  onToggleFullscreen,
  onHoldHint,
  onGoHome,
  onExitToLanding,
  onToggleSound,
  onReset
}) {
  const [audioMenuOpen, setAudioMenuOpen] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const [isHoldingHome, setIsHoldingHome] = useState(false);

  const holdStartRef = useRef(0);
  const holdRafRef = useRef(null);
  const holdCompletedRef = useRef(false);

  const cancelHomeHold = (showHint = false) => {
    if (holdRafRef.current) {
      window.cancelAnimationFrame(holdRafRef.current);
      holdRafRef.current = null;
    }
    const wasHolding = holdStartRef.current > 0;
    const wasCompleted = holdCompletedRef.current;
    holdStartRef.current = 0;
    holdCompletedRef.current = false;
    setIsHoldingHome(false);
    setHoldProgress(0);
    if (showHint && wasHolding && !wasCompleted && onHoldHint) {
      onHoldHint();
    }
  };

  useEffect(() => {
    return () => {
      if (holdRafRef.current) {
        window.cancelAnimationFrame(holdRafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!showActivityControls) {
      cancelHomeHold(false);
    }
  }, [showActivityControls]);

  const startHomeHold = (e) => {
    if (!parentLockEnabled) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (holdStartRef.current > 0) return;

    holdCompletedRef.current = false;
    holdStartRef.current = performance.now();
    setIsHoldingHome(true);
    setHoldProgress(0);

    const tick = (now) => {
      if (!holdStartRef.current) return;
      const elapsed = now - holdStartRef.current;
      const progress = Math.min(1, elapsed / HOME_HOLD_MS);
      setHoldProgress(progress);

      if (progress >= 1) {
        holdCompletedRef.current = true;
        holdStartRef.current = 0;
        holdRafRef.current = null;
        setIsHoldingHome(false);
        setHoldProgress(0);
        onGoHome();
        return;
      }

      holdRafRef.current = window.requestAnimationFrame(tick);
    };

    holdRafRef.current = window.requestAnimationFrame(tick);
  };

  const remainingSeconds = Math.max(1, Math.ceil((1 - holdProgress) * (HOME_HOLD_MS / 1000)));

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
            className={`pill-btn home-btn${isHoldingHome ? " is-holding" : ""}`}
            type="button"
            aria-label={
              parentLockEnabled
                ? "Hold for 5 seconds to go to Home screen"
                : "Go to Home screen"
            }
            onClick={() => {
              if (!parentLockEnabled) {
                onGoHome();
              }
            }}
            onPointerDown={startHomeHold}
            onPointerUp={() => cancelHomeHold(true)}
            onPointerLeave={() => cancelHomeHold(false)}
            onPointerCancel={() => cancelHomeHold(false)}
            onKeyDown={(e) => {
              if (parentLockEnabled && (e.key === "Enter" || e.key === " ") && !e.repeat) {
                e.preventDefault();
                startHomeHold(e);
              }
            }}
            onKeyUp={(e) => {
              if (parentLockEnabled && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                cancelHomeHold(true);
              }
            }}
            onContextMenu={(e) => e.preventDefault()}
          >
            {parentLockEnabled && (
              <span
                className="home-hold-progress"
                style={{ transform: `scaleX(${holdProgress})` }}
                aria-hidden="true"
              />
            )}
            <span className="home-btn-content">
              <HomeIcon className="btn-icon" />
              <span>{isHoldingHome ? `Hold ${remainingSeconds}s` : "Home"}</span>
            </span>
          </button>
        ) : (
          <button
            id="brand-mark"
            type="button"
            className="brand-mark brand-mark-btn"
            aria-label="Back to Welcome page"
            onClick={onExitToLanding}
          >
            <img src="./favicon.svg" alt="" className="brand-logo" width="36" height="36" />
            <span className="brand-title">edu-help</span>
          </button>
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
            aria-label="Volume and parent settings"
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
            parentLockEnabled={parentLockEnabled}
            onToggleParentLock={onToggleParentLock}
            reduceMotion={reduceMotion}
            onToggleReduceMotion={onToggleReduceMotion}
            fullscreenSupported={fullscreenSupported}
            isFullscreen={isFullscreen}
            onToggleFullscreen={onToggleFullscreen}
            onExitToLanding={onExitToLanding}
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
