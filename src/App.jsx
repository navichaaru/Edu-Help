import React, { useCallback, useEffect, useState } from "react";
import TopBar from "./components/layout/TopBar.jsx";
import LandingView from "./components/home/LandingView.jsx";
import HomeView from "./components/home/HomeView.jsx";
import LettersView from "./components/activities/LettersView.jsx";
import NumbersView from "./components/activities/NumbersView.jsx";
import ShapesView from "./components/activities/ShapesView.jsx";
import FreeDrawView from "./components/activities/draw/FreeDrawView.jsx";
import CategoryView from "./components/activities/CategoryView.jsx";
import MatchLinesView from "./components/activities/MatchLinesView.jsx";
import MemoryMatchView from "./components/activities/MemoryMatchView.jsx";
import OddOneOutView from "./components/activities/OddOneOutView.jsx";
import MistyWindowView from "./components/activities/MistyWindowView.jsx";
import PeekabooHouseView from "./components/activities/PeekabooHouseView.jsx";
import XylophoneView from "./components/activities/XylophoneView.jsx";
import ColorBasketsView from "./components/activities/ColorBasketsView.jsx";
import TapPlaygroundView from "./components/activities/TapPlaygroundView.jsx";
import Toast from "./components/ui/Toast.jsx";
import { CATEGORIES, LETTERS, NUMBERS, SHAPES } from "./data/learningData.js";
import { useToast } from "./hooks/useToast.js";
import {
  cancelSpeech,
  getSelectedVoiceName,
  isSpeechSupported,
  playGentleChime,
  playTone,
  setMasterVolume,
  setMusicVolume,
  setPreferredVoiceName,
  speakText,
  startBackgroundMusic,
  stopBackgroundMusic,
  subscribeVoices,
  unlockAudio
} from "./utils/audio.js";
import {
  installZoomAndGestureLock,
  isDocumentFullscreen,
  isFullscreenSupported,
  toggleFullscreen
} from "./utils/toddlerLock.js";

const AUDIO_PREFS_KEY = "edu-help-audio-prefs-v1";
const SESSION_STATE_KEY = "edu-help-session-v1";

const DEFAULT_CATEGORY_INDICES = {
  colors: 0,
  body: 0,
  animals: 0,
  vehicles: 0,
  birds: 0,
  fruits: 0,
  vegetables: 0,
  weather: 0,
  food: 0
};

function loadAudioPrefs() {
  try {
    const raw = localStorage.getItem(AUDIO_PREFS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) || {};
  } catch (_) {
    return {};
  }
}

function saveAudioPrefs(prefs) {
  try {
    localStorage.setItem(AUDIO_PREFS_KEY, JSON.stringify(prefs));
  } catch (_) {}
}

const ACTIVITY_TITLES = {
  letters: "Letters",
  numbers: "Numbers (1–50)",
  shapes: "Shapes",
  match: "Match Lines",
  memory: "Memory Flip",
  odd: "Odd One Out",
  draw: "Free Draw",
  colors: "Colors",
  body: "Body Parts",
  animals: "Animals",
  vehicles: "Vehicles",
  birds: "Birds",
  fruits: "Fruits",
  vegetables: "Vegetables",
  weather: "Weather",
  food: "Food & Snacks",
  misty: "Misty Window",
  peekaboo: "Peekaboo House",
  xylophone: "My First Xylophone",
  baskets: "Basket",
  playground: "Tap Anywhere"
};

function isValidView(candidate) {
  return candidate === "home" || Boolean(ACTIVITY_TITLES[candidate]);
}

function clampIndex(value, maxLen) {
  if (typeof value !== "number" || !Number.isFinite(value)) return 0;
  const idx = Math.floor(value);
  return idx >= 0 && idx < maxLen ? idx : 0;
}

function loadSessionState() {
  let saved = {};
  try {
    const raw = localStorage.getItem(SESSION_STATE_KEY);
    if (raw) {
      saved = JSON.parse(raw) || {};
    }
  } catch (_) {
    saved = {};
  }

  let hashView = "";
  try {
    hashView = window.location.hash.replace(/^#/, "").trim();
  } catch (_) {
    hashView = "";
  }

  const view = isValidView(hashView)
    ? hashView
    : isValidView(saved.view)
      ? saved.view
      : "home";

  // If already in an activity or previously entered, skip landing screen on reload.
  const hasEntered = view !== "home" || Boolean(saved.hasEntered);

  const savedCatIndices =
    saved.categoryIndices && typeof saved.categoryIndices === "object"
      ? saved.categoryIndices
      : {};

  const categoryIndices = { ...DEFAULT_CATEGORY_INDICES };
  Object.keys(DEFAULT_CATEGORY_INDICES).forEach((key) => {
    const maxLen = CATEGORIES[key]?.items?.length || 1;
    categoryIndices[key] = clampIndex(savedCatIndices[key], maxLen);
  });

  return {
    view,
    hasEntered,
    letterIndex: clampIndex(saved.letterIndex, LETTERS.length),
    numberIndex: clampIndex(saved.numberIndex, NUMBERS.length),
    shapeIndex: clampIndex(saved.shapeIndex, SHAPES.length),
    categoryIndices
  };
}

function saveSessionState(state) {
  try {
    localStorage.setItem(SESSION_STATE_KEY, JSON.stringify(state));
  } catch (_) {}
}

export default function App() {
  const initialPrefs = loadAudioPrefs();
  const initialSession = loadSessionState();

  const [hasEntered, setHasEntered] = useState(initialSession.hasEntered);
  const [view, setView] = useState(initialSession.view);
  const [soundEnabled, setSoundEnabled] = useState(
    initialPrefs.soundEnabled !== undefined ? Boolean(initialPrefs.soundEnabled) : true
  );
  const [masterVolume, setMasterVolumeState] = useState(
    typeof initialPrefs.masterVolume === "number" ? initialPrefs.masterVolume : 0.85
  );
  const [musicEnabled, setMusicEnabled] = useState(
    initialPrefs.musicEnabled !== undefined ? Boolean(initialPrefs.musicEnabled) : false
  );
  const [musicVolume, setMusicVolumeState] = useState(
    typeof initialPrefs.musicVolume === "number" ? initialPrefs.musicVolume : 0.25
  );
  const [parentLockEnabled, setParentLockEnabled] = useState(
    initialPrefs.parentLockEnabled !== undefined ? Boolean(initialPrefs.parentLockEnabled) : true
  );
  const [reduceMotion, setReduceMotion] = useState(
    initialPrefs.reduceMotion !== undefined ? Boolean(initialPrefs.reduceMotion) : false
  );
  const [isFullscreen, setIsFullscreen] = useState(() => isDocumentFullscreen());
  const [voices, setVoices] = useState([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState(
    typeof initialPrefs.voiceName === "string" ? initialPrefs.voiceName : ""
  );

  const [letterIndex, setLetterIndex] = useState(initialSession.letterIndex);
  const [numberIndex, setNumberIndex] = useState(initialSession.numberIndex);
  const [shapeIndex, setShapeIndex] = useState(initialSession.shapeIndex);
  const [categoryIndices, setCategoryIndices] = useState(initialSession.categoryIndices);
  const [resetToken, setResetToken] = useState(0);
  const [drawClearSignal, setDrawClearSignal] = useState(0);

  const { toast, showToast, hideToast } = useToast(2200);
  const fullscreenSupported = isFullscreenSupported();

  // Prevent pinch-to-zoom, multi-touch zoom, and accidental long-press menus on tablets.
  useEffect(() => {
    return installZoomAndGestureLock();
  }, []);

  // Track fullscreen changes cleanly.
  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(isDocumentFullscreen());
    document.addEventListener("fullscreenchange", syncFullscreen);
    document.addEventListener("webkitfullscreenchange", syncFullscreen);
    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreen);
      document.removeEventListener("webkitfullscreenchange", syncFullscreen);
    };
  }, []);

  // Persist active activity and position so accidental reloads resume right where the child was.
  useEffect(() => {
    saveSessionState({
      hasEntered,
      view,
      letterIndex,
      numberIndex,
      shapeIndex,
      categoryIndices
    });

    try {
      const targetHash = view === "home" ? "" : `#${view}`;
      if (window.location.hash !== targetHash) {
        const nextUrl = `${window.location.pathname}${window.location.search}${targetHash}`;
        window.history.replaceState({ eduHelpView: view }, "", nextUrl);
      }
    } catch (_) {}
  }, [hasEntered, view, letterIndex, numberIndex, shapeIndex, categoryIndices]);

  // Guard against accidental tablet/browser Back gestures while inside an activity.
  useEffect(() => {
    if (!parentLockEnabled || view === "home") return undefined;

    try {
      window.history.pushState({ eduHelpGuard: true, view }, "", window.location.href);
    } catch (_) {}

    const handlePopState = () => {
      try {
        window.history.pushState({ eduHelpGuard: true, view }, "", window.location.href);
      } catch (_) {}
      showToast("Hold Home for 5 seconds to go back");
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [parentLockEnabled, view, showToast]);

  useEffect(() => {
    setMasterVolume(masterVolume);
  }, [masterVolume]);

  useEffect(() => {
    setMusicVolume(musicVolume);
  }, [musicVolume]);

  useEffect(() => {
    if (selectedVoiceName) {
      setPreferredVoiceName(selectedVoiceName);
    }
  }, [selectedVoiceName]);

  useEffect(() => {
    const unsubscribe = subscribeVoices((list, activeName) => {
      setVoices(list);
      setSelectedVoiceName((prev) => prev || activeName || getSelectedVoiceName());
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    saveAudioPrefs({
      soundEnabled,
      masterVolume,
      musicEnabled,
      musicVolume,
      parentLockEnabled,
      reduceMotion,
      voiceName: selectedVoiceName
    });
  }, [
    soundEnabled,
    masterVolume,
    musicEnabled,
    musicVolume,
    parentLockEnabled,
    reduceMotion,
    selectedVoiceName
  ]);

  useEffect(() => {
    if (musicEnabled) {
      startBackgroundMusic();
    } else {
      stopBackgroundMusic();
    }
    return () => {
      stopBackgroundMusic();
    };
  }, [musicEnabled]);

  useEffect(() => {
    const handleFirstTouch = () => {
      unlockAudio();
    };
    window.addEventListener("pointerdown", handleFirstTouch, { passive: true });
    return () => window.removeEventListener("pointerdown", handleFirstTouch);
  }, []);

  const handleSpeak = useCallback(
    (spoken, caption) => {
      showToast(caption || spoken);
      speakText(soundEnabled, spoken);
    },
    [soundEnabled, showToast]
  );

  const navigateTo = useCallback(
    (nextView) => {
      hideToast();
      cancelSpeech();
      setView(nextView);
    },
    [hideToast]
  );

  const handleEnterWorld = (withFullscreen = false) => {
    unlockAudio();
    playGentleChime(soundEnabled);
    if (withFullscreen && fullscreenSupported && !isDocumentFullscreen()) {
      toggleFullscreen().then(setIsFullscreen);
    }
    setHasEntered(true);
    setView("home");
  };

  const handleReset = () => {
    if (view === "draw") {
      setDrawClearSignal((s) => s + 1);
      return;
    }

    setResetToken((t) => t + 1);
    playGentleChime(soundEnabled);

    if (view === "letters") {
      setLetterIndex(0);
      handleSpeak(`${LETTERS[0].letter}. ${LETTERS[0].word}.`, `${LETTERS[0].letter} — ${LETTERS[0].word}`);
    } else if (view === "numbers") {
      setNumberIndex(0);
      const first = NUMBERS[0];
      handleSpeak(`${first.word}. ${first.word} ${first.singular}.`, `${first.value} — ${first.word} ${first.singular}`);
    } else if (view === "shapes") {
      setShapeIndex(0);
      handleSpeak(SHAPES[0].spoken, SHAPES[0].name);
    } else if (CATEGORIES[view]) {
      setCategoryIndices((prev) => ({ ...prev, [view]: 0 }));
      const first = CATEGORIES[view].items[0];
      handleSpeak(first.spoken, first.name);
    } else if (view === "match") {
      showToast("New matching puzzle!");
    } else if (view === "memory") {
      showToast("Fresh memory cards!");
    } else if (view === "odd") {
      showToast("New puzzle!");
    } else if (view === "misty") {
      showToast("Fresh misty window!");
    } else if (view === "peekaboo") {
      showToast("New friends hiding!");
    } else if (view === "baskets") {
      showToast("Fresh color baskets!");
    } else if (view === "playground") {
      showToast("Clean canvas — tap anywhere!");
    }
  };

  const activeCategory = CATEGORIES[view];
  const showLanding = !hasEntered && view === "home";

  return (
    <div className={`app-shell${reduceMotion ? " reduce-motion" : ""}`}>
      {!showLanding && (
        <TopBar
          title={ACTIVITY_TITLES[view]}
          showActivityControls={view !== "home"}
          soundEnabled={soundEnabled}
          speechSupported={isSpeechSupported}
          masterVolume={masterVolume}
          onChangeMasterVolume={(val) => {
            setMasterVolumeState(val);
            if (val > 0 && !soundEnabled) setSoundEnabled(true);
          }}
          musicEnabled={musicEnabled}
          onToggleMusic={() => {
            unlockAudio();
            setMusicEnabled((prev) => !prev);
          }}
          musicVolume={musicVolume}
          onChangeMusicVolume={(val) => setMusicVolumeState(val)}
          voices={voices}
          selectedVoiceName={selectedVoiceName}
          onChangeVoice={(name) => {
            setSelectedVoiceName(name);
            setPreferredVoiceName(name);
            if (soundEnabled) {
              speakText(true, "Hello! Let's play and learn together.");
            }
          }}
          onTestVoice={() => {
            setSoundEnabled(true);
            speakText(true, "Hello! Let's play and learn together.");
          }}
          parentLockEnabled={parentLockEnabled}
          onToggleParentLock={() => setParentLockEnabled((prev) => !prev)}
          reduceMotion={reduceMotion}
          onToggleReduceMotion={() => setReduceMotion((prev) => !prev)}
          fullscreenSupported={fullscreenSupported}
          isFullscreen={isFullscreen}
          onToggleFullscreen={async () => {
            const next = await toggleFullscreen();
            setIsFullscreen(next);
          }}
          onHoldHint={() => showToast("Hold Home for 5 seconds to go back")}
          onGoHome={() => {
            playTone(soundEnabled, 523.25, 0.12, 0, 0.09);
            navigateTo("home");
          }}
          onExitToLanding={() => {
            hideToast();
            cancelSpeech();
            setHasEntered(false);
            setView("home");
          }}
          onToggleSound={() => {
            setSoundEnabled((prev) => {
              const next = !prev;
              if (!next) cancelSpeech();
              else playGentleChime(true);
              return next;
            });
          }}
          onReset={handleReset}
        />
      )}

      <main className="main-stage">
        {showLanding && (
          <LandingView
            onEnter={() => handleEnterWorld(false)}
            onEnterActivity={(activityId) => {
              unlockAudio();
              playGentleChime(soundEnabled);
              setHasEntered(true);
              navigateTo(activityId);
            }}
            onEnterFullscreen={() => handleEnterWorld(true)}
            fullscreenSupported={fullscreenSupported}
          />
        )}
        {!showLanding && view === "home" && (
          <HomeView
            onSelectActivity={(activity) => {
              playGentleChime(soundEnabled);
              navigateTo(activity);
            }}
          />
        )}
        {view === "letters" && (
          <LettersView
            index={letterIndex}
            resetToken={resetToken}
            onChangeIndex={setLetterIndex}
            soundEnabled={soundEnabled}
            onSpeak={handleSpeak}
          />
        )}
        {view === "numbers" && (
          <NumbersView
            index={numberIndex}
            resetToken={resetToken}
            onChangeIndex={setNumberIndex}
            soundEnabled={soundEnabled}
            onSpeak={handleSpeak}
          />
        )}
        {view === "shapes" && (
          <ShapesView
            index={shapeIndex}
            resetToken={resetToken}
            onChangeIndex={setShapeIndex}
            soundEnabled={soundEnabled}
            onSpeak={handleSpeak}
          />
        )}
        {view === "match" && (
          <MatchLinesView
            resetToken={resetToken}
            soundEnabled={soundEnabled}
            onSpeak={handleSpeak}
          />
        )}
        {view === "memory" && (
          <MemoryMatchView
            resetToken={resetToken}
            soundEnabled={soundEnabled}
            onSpeak={handleSpeak}
          />
        )}
        {view === "odd" && (
          <OddOneOutView
            resetToken={resetToken}
            soundEnabled={soundEnabled}
            onSpeak={handleSpeak}
          />
        )}
        {view === "draw" && (
          <FreeDrawView
            soundEnabled={soundEnabled}
            requestClearSignal={drawClearSignal}
            onToast={showToast}
          />
        )}
        {view === "misty" && (
          <MistyWindowView
            resetToken={resetToken}
            soundEnabled={soundEnabled}
            onSpeak={handleSpeak}
          />
        )}
        {view === "peekaboo" && (
          <PeekabooHouseView
            resetToken={resetToken}
            soundEnabled={soundEnabled}
            onSpeak={handleSpeak}
          />
        )}
        {view === "xylophone" && (
          <XylophoneView
            resetToken={resetToken}
            soundEnabled={soundEnabled}
            onSpeak={handleSpeak}
          />
        )}
        {view === "baskets" && (
          <ColorBasketsView
            resetToken={resetToken}
            soundEnabled={soundEnabled}
            onSpeak={handleSpeak}
          />
        )}
        {view === "playground" && (
          <TapPlaygroundView
            resetToken={resetToken}
            soundEnabled={soundEnabled}
          />
        )}
        {activeCategory && (
          <CategoryView
            key={activeCategory.id}
            category={activeCategory}
            index={categoryIndices[activeCategory.id] || 0}
            resetToken={resetToken}
            onChangeIndex={(nextIdx) =>
              setCategoryIndices((prev) => ({ ...prev, [activeCategory.id]: nextIdx }))
            }
            soundEnabled={soundEnabled}
            onSpeak={handleSpeak}
          />
        )}
      </main>

      <Toast text={toast.text} visible={toast.visible} />
    </div>
  );
}
