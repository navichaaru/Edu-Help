import React, { useEffect, useRef, useState } from "react";
import { CATEGORIES } from "../../data/learningData.js";
import { playCelebration, playGentleChime, playTone } from "../../utils/audio.js";
import { PictureArt } from "../ui/Illustration.jsx";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const ROUND_SIZE = 6;

const COLOR_DEFINITIONS = [
  {
    id: "red",
    name: "Red",
    color: "#E04A4A",
    bg: "#FFEBEB",
    items: [
      { id: "c-apple", name: "Red Apple", picture: "🍎", icon: "apple" },
      { id: "c-strawberry", name: "Strawberry", picture: "🍓", icon: "berry" },
      { id: "c-tomato", name: "Tomato", picture: "🍅", icon: "tomato" },
      { id: "c-firetruck", name: "Fire Truck", picture: "🚒", icon: "firetruck" },
      { id: "c-cherries", name: "Cherries", picture: "🍒", icon: "berry" },
      { id: "c-ladybug", name: "Ladybug", picture: "🐞", icon: "berry" }
    ]
  },
  {
    id: "yellow",
    name: "Yellow",
    color: "#D99A00",
    bg: "#FFF8D8",
    items: [
      { id: "c-banana", name: "Banana", picture: "🍌", icon: "banana" },
      { id: "c-lemon", name: "Lemon", picture: "🍋", icon: "orange" },
      { id: "c-corn", name: "Corn", picture: "🌽", icon: "corn" },
      { id: "c-taxi", name: "Taxi", picture: "🚕", icon: "car" },
      { id: "c-chick", name: "Baby Chick", picture: "🐥", icon: "duck" },
      { id: "c-sun", name: "Sun", picture: "☀️", icon: "sun" }
    ]
  },
  {
    id: "green",
    name: "Green",
    color: "#36945E",
    bg: "#E6F6EC",
    items: [
      { id: "c-broccoli", name: "Broccoli", picture: "🥦", icon: "broccoli" },
      { id: "c-frog", name: "Frog", picture: "🐸", icon: "cat" },
      { id: "c-turtle", name: "Turtle", picture: "🐢", icon: "cat" },
      { id: "c-pear", name: "Pear", picture: "🍐", icon: "apple" },
      { id: "c-cucumber", name: "Cucumber", picture: "🥒", icon: "pea" },
      { id: "c-peas", name: "Peas", picture: "🫛", icon: "pea" }
    ]
  },
  {
    id: "blue",
    name: "Blue",
    color: "#3578BE",
    bg: "#E8F3FD",
    items: [
      { id: "c-blueberries", name: "Blueberries", picture: "🫐", icon: "grapes" },
      { id: "c-whale", name: "Whale", picture: "🐳", icon: "whale" },
      { id: "c-peacock", name: "Peacock", picture: "🦚", icon: "peacock" },
      { id: "c-policecar", name: "Police Car", picture: "🚓", icon: "car" },
      { id: "c-dolphin", name: "Dolphin", picture: "🐬", icon: "fish" },
      { id: "c-jeans", name: "Blue Jeans", picture: "👖", icon: "block" }
    ]
  },
  {
    id: "orange",
    name: "Orange",
    color: "#E37222",
    bg: "#FFF0E3",
    items: [
      { id: "c-carrot", name: "Carrot", picture: "🥕", icon: "carrot" },
      { id: "c-orange", name: "Orange", picture: "🍊", icon: "orange" },
      { id: "c-pumpkin", name: "Pumpkin", picture: "🎃", icon: "pumpkin" },
      { id: "c-tiger", name: "Tiger", picture: "🐯", icon: "lion" },
      { id: "c-peach", name: "Peach", picture: "🍑", icon: "orange" },
      { id: "c-fox", name: "Fox", picture: "🦊", icon: "dog" }
    ]
  },
  {
    id: "purple",
    name: "Purple",
    color: "#7E57D4",
    bg: "#F1EBFE",
    items: [
      { id: "c-grapes", name: "Grapes", picture: "🍇", icon: "grapes" },
      { id: "c-eggplant", name: "Eggplant", picture: "🍆", icon: "onion" },
      { id: "c-onion", name: "Onion", picture: "🧅", icon: "onion" },
      { id: "c-octopus", name: "Octopus", picture: "🐙", icon: "fish" },
      { id: "c-butterfly", name: "Butterfly", picture: "🦋", icon: "flower" },
      { id: "c-umbrella", name: "Umbrella", picture: "☂️", icon: "umbrella" }
    ]
  }
];

const SORT_MODES = [
  { id: "colors", label: "Colors" },
  {
    id: "fruits_veggies",
    label: "Fruits & Veggies",
    baskets: [
      { id: "fruits", name: "Fruits", badge: "🍎", color: "#E04A4A", bg: "#FFEBEB", items: CATEGORIES.fruits.items },
      { id: "vegetables", name: "Vegetables", badge: "🥕", color: "#36945E", bg: "#E6F6EC", items: CATEGORIES.vegetables.items }
    ]
  },
  {
    id: "animals_vehicles",
    label: "Animals & Vehicles",
    baskets: [
      { id: "animals", name: "Animals", badge: "🦁", color: "#D97B29", bg: "#FFF2E2", items: CATEGORIES.animals.items },
      { id: "vehicles", name: "Vehicles", badge: "🚗", color: "#3578BE", bg: "#E8F3FD", items: CATEGORIES.vehicles.items }
    ]
  },
  {
    id: "three_groups",
    label: "Animals, Birds & Vehicles",
    baskets: [
      { id: "animals", name: "Animals", badge: "🐘", color: "#D97B29", bg: "#FFF2E2", items: CATEGORIES.animals.items },
      { id: "birds", name: "Birds", badge: "🦜", color: "#2A9D8F", bg: "#E3F6F3", items: CATEGORIES.birds.items },
      { id: "vehicles", name: "Vehicles", badge: "🚌", color: "#3578BE", bg: "#E8F3FD", items: CATEGORIES.vehicles.items }
    ]
  }
];

function WovenBasketIcon({ color, rimColor }) {
  return (
    <svg className="woven-basket-svg" viewBox="0 0 160 112" aria-hidden="true">
      {/* Handle arch */}
      <path
        d="M36 40 C36 6, 124 6, 124 40"
        fill="none"
        stroke={rimColor}
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* Basket body */}
      <path
        d="M16 42 L144 42 L128 100 C126 105 121 108 116 108 L44 108 C39 108 34 105 32 100 Z"
        fill={color}
      />
      {/* Woven highlight stripes */}
      <path d="M24 62 L136 62" stroke="rgba(255,255,255,0.32)" strokeWidth="4" strokeLinecap="round" />
      <path d="M28 80 L132 80" stroke="rgba(255,255,255,0.28)" strokeWidth="4" strokeLinecap="round" />
      <path d="M33 96 L127 96" stroke="rgba(255,255,255,0.22)" strokeWidth="4" strokeLinecap="round" />
      {/* Top rim */}
      <rect x="8" y="34" width="144" height="18" rx="9" fill={rimColor} />
    </svg>
  );
}

/**
 * Re-developed "Basket" sorting game modeled on TinyFingers' precision:
 * - Choose what to sort: Colors, Fruits & Veggies, Animals & Vehicles, or 3-way mix.
 * - For Colors, choose 2, 3, or 4 baskets.
 * - Shows ONE clear active object at a time; tap the matching basket OR drag into it.
 * - Keyboard keys 1–4 pick baskets left to right.
 * - 6 objects settle inside their finished baskets with gentle 2nd-miss highlighting.
 */
export default function ColorBasketsView({ resetToken, soundEnabled, onSpeak }) {
  const [sortModeId, setSortModeId] = useState("colors");
  const [colorCount, setColorCount] = useState(3);
  const basketRefs = useRef({});
  const colorSetBagRef = useRef([]);

  const buildRound = (modeId, numColors) => {
    let baskets = [];
    if (modeId === "colors") {
      if (colorSetBagRef.current.length < numColors) {
        colorSetBagRef.current = shuffle(COLOR_DEFINITIONS);
      }
      baskets = colorSetBagRef.current.splice(0, numColors).map((c) => ({
        id: c.id,
        name: c.name,
        badge: null,
        color: c.color,
        bg: c.bg,
        items: c.items
      }));
    } else {
      const def = SORT_MODES.find((m) => m.id === modeId) || SORT_MODES[1];
      baskets = def.baskets;
    }

    // Build a balanced queue of ROUND_SIZE (6) items across the active baskets.
    const queue = [];
    const perBasketPools = {};
    baskets.forEach((b) => {
      perBasketPools[b.id] = shuffle(b.items);
    });

    for (let i = 0; i < ROUND_SIZE; i += 1) {
      const basket = baskets[i % baskets.length];
      let pool = perBasketPools[basket.id];
      if (!pool.length) {
        pool = shuffle(basket.items);
        perBasketPools[basket.id] = pool;
      }
      const picked = pool.shift();
      queue.push({
        uid: `${picked.id}-${i}-${Math.random().toString(36).slice(2, 6)}`,
        name: picked.name,
        picture: picked.picture,
        icon: picked.icon,
        targetId: basket.id,
        targetName: basket.name,
        targetColor: basket.color,
        targetBg: basket.bg
      });
    }

    return {
      baskets,
      queue: shuffle(queue)
    };
  };

  const [round, setRound] = useState(() => buildRound("colors", 3));
  const [cursor, setCursor] = useState(0);
  const [placedByBasket, setPlacedByBasket] = useState({});
  const [misses, setMisses] = useState(0);
  const [wiggleBasketId, setWiggleBasketId] = useState(null);
  const [dragState, setDragState] = useState(null);

  const startNewRound = (nextMode = sortModeId, nextColorCount = colorCount, announce = false) => {
    const next = buildRound(nextMode, nextColorCount);
    setRound(next);
    setCursor(0);
    setPlacedByBasket({});
    setMisses(0);
    setWiggleBasketId(null);
    setDragState(null);
    if (announce && next.queue[0]) {
      playGentleChime(soundEnabled);
      const first = next.queue[0];
      onSpeak(`Where does the ${first.name} go?`, first.name);
    }
  };

  useEffect(() => {
    colorSetBagRef.current = [];
    startNewRound(sortModeId, colorCount, false);
  }, [sortModeId, colorCount, resetToken]);

  const currentItem = round.queue[cursor] || null;
  const isFinished = cursor >= round.queue.length;
  const showHint = misses >= 2 && Boolean(currentItem);

  const handlePlace = (basketId) => {
    if (!currentItem || isFinished) return;

    if (basketId === currentItem.targetId) {
      const nextPlaced = {
        ...placedByBasket,
        [basketId]: [...(placedByBasket[basketId] || []), currentItem]
      };
      setPlacedByBasket(nextPlaced);
      setMisses(0);
      setWiggleBasketId(null);

      const nextCursor = cursor + 1;
      setCursor(nextCursor);

      if (nextCursor >= round.queue.length) {
        playCelebration(soundEnabled);
        onSpeak("Yay! Every basket is full!", "All 6 sorted!");
      } else {
        playGentleChime(soundEnabled);
        const label =
          sortModeId === "colors"
            ? `${currentItem.name} goes in ${currentItem.targetName}!`
            : `${currentItem.name} belongs in ${currentItem.targetName}!`;
        onSpeak(label, `${currentItem.targetName}!`);
      }
    } else {
      const nextMiss = misses + 1;
      setMisses(nextMiss);
      setWiggleBasketId(`${basketId}-${Date.now()}`);
      playTone(soundEnabled, 360, 0.14, 0, 0.07);
      const hintText =
        nextMiss >= 2
          ? `Look at the glowing ${currentItem.targetName} basket!`
          : `Try another basket for the ${currentItem.name}!`;
      onSpeak(hintText, nextMiss >= 2 ? `Try ${currentItem.targetName}!` : "Try again!");
    }
  };

  // Keyboard support (1–4 picks basket left to right, just like TinyFingers)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (isFinished || e.metaKey || e.ctrlKey || e.altKey) return;
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= round.baskets.length) {
        const chosen = round.baskets[num - 1];
        if (chosen) handlePlace(chosen.id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [round.baskets, currentItem, isFinished, misses, cursor, placedByBasket]);

  const handleDragStart = (e) => {
    if (!currentItem || isFinished) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDragState({ x: e.clientX, y: e.clientY, moved: false });
  };

  const handleDragMove = (e) => {
    if (!dragState) return;
    setDragState((prev) => (prev ? { ...prev, x: e.clientX, y: e.clientY, moved: true } : null));
  };

  const handleDragEnd = (e) => {
    if (!dragState) return;
    const { moved } = dragState;
    setDragState(null);

    if (!moved && currentItem) {
      playGentleChime(soundEnabled);
      onSpeak(
        `${currentItem.name}. Tap the ${currentItem.targetName} basket!`,
        `${currentItem.name} → ${currentItem.targetName}`
      );
      return;
    }

    for (const basket of round.baskets) {
      const el = basketRefs.current[basket.id];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (
        e.clientX >= rect.left - 18 &&
        e.clientX <= rect.right + 18 &&
        e.clientY >= rect.top - 18 &&
        e.clientY <= rect.bottom + 18
      ) {
        handlePlace(basket.id);
        return;
      }
    }
  };

  return (
    <section id="view-baskets" className="view view-baskets active" aria-label="Basket sorting game">
      <div className="basket-controls-top">
        <div className="match-theme-bar" role="tablist" aria-label="Sorting category">
          {SORT_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={sortModeId === m.id}
              className={`mode-pill${sortModeId === m.id ? " active" : ""}`}
              onClick={() => setSortModeId(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>

        {sortModeId === "colors" && (
          <div className="basket-level-bar" aria-label="Number of color baskets">
            {[2, 3, 4].map((cnt) => (
              <button
                key={cnt}
                type="button"
                className={`mini-toggle-btn${colorCount === cnt ? " active" : ""}`}
                onClick={() => setColorCount(cnt)}
              >
                {cnt} Colors
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="basket-stage">
        <div className="basket-progress-row" aria-label={`Sorted ${cursor} of ${round.queue.length}`}>
          {round.queue.map((item, idx) => (
            <span
              key={item.uid}
              className={`basket-progress-dot${idx < cursor ? " done" : idx === cursor ? " active" : ""}`}
              style={idx < cursor ? { background: item.targetColor } : undefined}
            />
          ))}
        </div>

        {!isFinished && currentItem ? (
          <div className="basket-active-zone">
            <p className="basket-prompt">
              Tap the matching basket (or drag the picture)!
            </p>
            <button
              type="button"
              className={`basket-current-card pop-animate${dragState?.moved ? " is-dragging" : ""}`}
              style={
                sortModeId === "colors"
                  ? { background: currentItem.targetBg, borderColor: currentItem.targetColor }
                  : { background: "#FFFFFF", borderColor: "#E5DAC6" }
              }
              aria-label={`${currentItem.name}. Drag or tap matching basket.`}
              onPointerDown={handleDragStart}
              onPointerMove={handleDragMove}
              onPointerUp={handleDragEnd}
              onPointerCancel={() => setDragState(null)}
            >
              <PictureArt picture={currentItem.picture} icon={currentItem.icon} size="lg" />
              <span className="basket-current-label">{currentItem.name}</span>
              {sortModeId === "colors" && (
                <span
                  className="basket-color-chip"
                  style={{ background: currentItem.targetColor }}
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        ) : (
          <div className="basket-done-banner pop-animate">
            <h2 className="basket-done-title">Yay! Every basket is finished!</h2>
            <button
              type="button"
              className="play-again-btn"
              onClick={() => startNewRound(sortModeId, colorCount, true)}
            >
              Play Again
            </button>
          </div>
        )}

        <div className={`basket-row-precise count-${round.baskets.length}`}>
          {round.baskets.map((basket, idx) => {
            const settled = placedByBasket[basket.id] || [];
            const isHinted = showHint && currentItem?.targetId === basket.id;
            const isWiggling = wiggleBasketId && wiggleBasketId.startsWith(`${basket.id}-`);
            return (
              <button
                key={basket.id}
                ref={(el) => {
                  basketRefs.current[basket.id] = el;
                }}
                type="button"
                className={`basket-target-btn${isHinted ? " is-hinted" : ""}${isWiggling ? " quiz-wiggle" : ""}`}
                style={{ background: basket.bg, borderColor: isHinted ? "#FFB703" : basket.color }}
                aria-label={`${basket.name} basket (key ${idx + 1})`}
                onClick={() => handlePlace(basket.id)}
              >
                <div className="basket-settled-items">
                  {settled.map((s) => (
                    <span key={s.uid} className="basket-settled-chip" aria-hidden="true">
                      {s.picture}
                    </span>
                  ))}
                </div>

                <WovenBasketIcon color={basket.color} rimColor={basket.color} />

                <span className="basket-target-label" style={{ color: basket.color }}>
                  {basket.badge ? `${basket.badge} ` : ""}
                  {basket.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {dragState && dragState.moved && currentItem && (
        <div
          className="drag-ghost basket-drag-ghost"
          style={{ left: dragState.x, top: dragState.y }}
          aria-hidden="true"
        >
          <PictureArt picture={currentItem.picture} icon={currentItem.icon} size="md" />
        </div>
      )}
    </section>
  );
}
