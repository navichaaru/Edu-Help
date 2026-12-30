import React, { useCallback, useEffect, useState } from "react";
import TopBar from "./components/layout/TopBar.jsx";
import HomeView from "./components/home/HomeView.jsx";
import LettersView from "./components/activities/LettersView.jsx";
import NumbersView from "./components/activities/NumbersView.jsx";
import ShapesView from "./components/activities/ShapesView.jsx";
import FreeDrawView from "./components/activities/draw/FreeDrawView.jsx";
import CategoryView from "./components/activities/CategoryView.jsx";
import MatchLinesView from "./components/activities/MatchLinesView.jsx";
import MemoryMatchView from "./components/activities/MemoryMatchView.jsx";
import OddOneOutView from "./components/activities/OddOneOutView.jsx";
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

const AUDIO_PREFS_KEY = "edu-help-audio-prefs-v1";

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
  food: "Food & Snacks"
};

export default function App() {
  const initialPrefs = loadAudioPrefs();

  const [view, setView] = useState("home");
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
  const [voices, setVoices] = useState([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState(
    typeof initialPrefs.voiceName === "string" ? initialPrefs.voiceName : ""
  );

  const [letterIndex, setLetterIndex] = useState(0);
  const [numberIndex, setNumberIndex] = useState(0);
  const [shapeIndex, setShapeIndex] = useState(0);
  const [categoryIndices, setCategoryIndices] = useState({
    colors: 0,
    body: 0,
    animals: 0,
    vehicles: 0,
    birds: 0,
    fruits: 0,
    vegetables: 0,
    weather: 0,
    food: 0
  });
  const [resetToken, setResetToken] = useState(0);
  const [drawClearSignal, setDrawClearSignal] = useState(0);

  const { toast, showToast, hideToast } = useToast(2200);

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
      voiceName: selectedVoiceName
    });
  }, [soundEnabled, masterVolume, musicEnabled, musicVolume, selectedVoiceName]);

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
    }
  };

  const activeCategory = CATEGORIES[view];

  return (
    <div className="app-shell">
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
        onGoHome={() => {
          playTone(soundEnabled, 523.25, 0.12, 0, 0.09);
          navigateTo("home");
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

      <main className="main-stage">
        {view === "home" && (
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
