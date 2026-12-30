import React, { useEffect, useRef, useState } from "react";
import { CATEGORIES, SHAPES } from "../../data/learningData.js";
import { playCelebration, playGentleChime, playTone } from "../../utils/audio.js";
import { PictureArt, ShapeGraphic } from "../ui/Illustration.jsx";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const MEMORY_THEMES = [
  { id: "animals", label: "Animals" },
  { id: "fruits", label: "Fruits" },
  { id: "vehicles", label: "Vehicles" },
  { id: "colors", label: "Colors" },
  { id: "shapes", label: "Shapes" },
  { id: "food", label: "Food" }
];

function getThemePool(themeId) {
  if (themeId === "shapes") {
    return SHAPES.map((s) => ({
      key: s.id,
      name: s.name,
      color: s.color,
      bg: s.bg,
      type: "shape",
      shapeId: s.id
    }));
  }
  const cat = CATEGORIES[themeId] || CATEGORIES.animals;
  return cat.items.map((it) => ({
    key: it.id,
    name: it.name,
    color: it.color,
    bg: it.bg,
    type: "icon",
    icon: it.icon,
    picture: it.picture
  }));
}

/**
 * Calm Memory Flip game for toddlers: 6 cards (3 pairs) or 8 cards (4 pairs).
 * Tracks recently used items so pressing Play Again deals fresh pictures.
 */
export default function MemoryMatchView({ resetToken, soundEnabled, onSpeak }) {
  const [theme, setTheme] = useState("animals");
  const [pairCount, setPairCount] = useState(3);
  const usedBagRef = useRef({});
  const lockTimerRef = useRef(null);

  const buildDeck = (themeId, pairs) => {
    const pool = getThemePool(themeId);
    let bag = usedBagRef.current[themeId] || [];
    if (bag.length < pairs) {
      bag = shuffle(pool);
    }
    const chosen = bag.slice(0, pairs);
    usedBagRef.current[themeId] = bag.slice(pairs);

    const doubled = chosen.flatMap((entry) => [
      { ...entry, cardId: `${entry.key}-a` },
      { ...entry, cardId: `${entry.key}-b` }
    ]);
    return shuffle(doubled);
  };

  const [cards, setCards] = useState(() => buildDeck("animals", 3));
  const [flippedIds, setFlippedIds] = useState([]);
  const [matchedKeys, setMatchedKeys] = useState({});
  const [isChecking, setIsChecking] = useState(false);

  const startNewGame = (nextTheme = theme, nextPairs = pairCount) => {
    if (lockTimerRef.current) {
      window.clearTimeout(lockTimerRef.current);
      lockTimerRef.current = null;
    }
    setCards(buildDeck(nextTheme, nextPairs));
    setFlippedIds([]);
    setMatchedKeys({});
    setIsChecking(false);
  };

  useEffect(() => {
    startNewGame(theme, pairCount);
    return () => {
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    };
  }, [theme, pairCount, resetToken]);

  const allMatched = Object.keys(matchedKeys).length === pairCount;

  const handleCardTap = (card) => {
    if (isChecking) return;
    if (matchedKeys[card.key]) return;
    if (flippedIds.includes(card.cardId)) return;

    playTone(soundEnabled, 587.33, 0.12, 0, 0.08);
    const nextFlipped = [...flippedIds, card.cardId];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 1) {
      onSpeak(card.name, card.name);
      return;
    }

    const firstCard = cards.find((c) => c.cardId === nextFlipped[0]);
    if (firstCard && firstCard.key === card.key) {
      const nextMatched = { ...matchedKeys, [card.key]: true };
      setMatchedKeys(nextMatched);
      setFlippedIds([]);
      playCelebration(soundEnabled);
      if (Object.keys(nextMatched).length === pairCount) {
        onSpeak(`Yay! You matched every pair!`, "All pairs matched!");
      } else {
        onSpeak(`Match! Two ${card.name}s!`, `Matched ${card.name}!`);
      }
    } else {
      setIsChecking(true);
      onSpeak(card.name, card.name);
      lockTimerRef.current = window.setTimeout(() => {
        setFlippedIds([]);
        setIsChecking(false);
      }, 950);
    }
  };

  return (
    <section id="view-memory" className="view view-memory active" aria-label="Memory Flip game">
      <div className="match-theme-bar" role="tablist" aria-label="Memory themes">
        {MEMORY_THEMES.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={theme === t.id}
            className={`mode-pill${theme === t.id ? " active" : ""}`}
            onClick={() => {
              playGentleChime(soundEnabled);
              setTheme(t.id);
            }}
          >
            {t.label}
          </button>
        ))}

        <div className="memory-size-toggle">
          <button
            type="button"
            className={`mini-toggle-btn${pairCount === 3 ? " active" : ""}`}
            onClick={() => setPairCount(3)}
          >
            6 Cards
          </button>
          <button
            type="button"
            className={`mini-toggle-btn${pairCount === 4 ? " active" : ""}`}
            onClick={() => setPairCount(4)}
          >
            8 Cards
          </button>
        </div>
      </div>

      <div className={`memory-grid pairs-${pairCount}`}>
        {cards.map((card) => {
          const isRevealed = Boolean(matchedKeys[card.key]) || flippedIds.includes(card.cardId);
          const isMatched = Boolean(matchedKeys[card.key]);
          return (
            <button
              key={card.cardId}
              type="button"
              className={`memory-card${isRevealed ? " flipped" : ""}${isMatched ? " matched pop-animate" : ""}`}
              style={
                isRevealed
                  ? { background: card.bg || "#FFFFFF", borderColor: isMatched ? "#4CB963" : card.color }
                  : undefined
              }
              aria-label={isRevealed ? card.name : "Hidden card, tap to flip"}
              onClick={() => handleCardTap(card)}
            >
              {isRevealed ? (
                <div className="memory-card-face">
                  <div className="memory-card-art">
                    {card.type === "shape" ? (
                      <ShapeGraphic shapeId={card.shapeId} color={card.color} />
                    ) : (
                      <PictureArt picture={card.picture} icon={card.icon} size="md" />
                    )}
                  </div>
                  <span className="memory-card-label">{card.name}</span>
                </div>
              ) : (
                <div className="memory-card-back" aria-hidden="true">
                  <span className="memory-star">★</span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {allMatched && (
        <button
          type="button"
          className="play-again-btn pop-animate"
          onClick={() => {
            playGentleChime(soundEnabled);
            startNewGame(theme, pairCount);
          }}
        >
          Play Again
        </button>
      )}
    </section>
  );
}
