import React, { useEffect, useRef, useState } from "react";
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

const COLOR_BASKETS = [
  {
    id: "red",
    name: "Red",
    color: "#E64B45",
    bg: "#FFECEB",
    items: [
      { id: "cb-apple", name: "Apple", picture: "🍎", icon: "apple" },
      { id: "cb-strawberry", name: "Strawberry", picture: "🍓", icon: "berry" },
      { id: "cb-tomato", name: "Tomato", picture: "🍅", icon: "tomato" },
      { id: "cb-firetruck", name: "Fire Truck", picture: "🚒", icon: "firetruck" },
      { id: "cb-cherries", name: "Cherries", picture: "🍒", icon: "berry" },
      { id: "cb-ladybug", name: "Ladybug", picture: "🐞", icon: "berry" }
    ]
  },
  {
    id: "yellow",
    name: "Yellow",
    color: "#D99400",
    bg: "#FFF7D6",
    items: [
      { id: "cb-banana", name: "Banana", picture: "🍌", icon: "banana" },
      { id: "cb-lemon", name: "Lemon", picture: "🍋", icon: "orange" },
      { id: "cb-corn", name: "Corn", picture: "🌽", icon: "corn" },
      { id: "cb-taxi", name: "Taxi", picture: "🚕", icon: "car" },
      { id: "cb-chick", name: "Baby Chick", picture: "🐥", icon: "duck" },
      { id: "cb-sun", name: "Sun", picture: "☀️", icon: "sun" }
    ]
  },
  {
    id: "green",
    name: "Green",
    color: "#3E9C67",
    bg: "#E6F6EC",
    items: [
      { id: "cb-broccoli", name: "Broccoli", picture: "🥦", icon: "broccoli" },
      { id: "cb-frog", name: "Frog", picture: "🐸", icon: "cat" },
      { id: "cb-turtle", name: "Turtle", picture: "🐢", icon: "cat" },
      { id: "cb-pear", name: "Pear", picture: "🍐", icon: "apple" },
      { id: "cb-cucumber", name: "Cucumber", picture: "🥒", icon: "pea" },
      { id: "cb-peas", name: "Peas", picture: "🫛", icon: "pea" }
    ]
  },
  {
    id: "blue",
    name: "Blue",
    color: "#3B82C4",
    bg: "#E8F3FD",
    items: [
      { id: "cb-blueberries", name: "Blueberries", picture: "🫐", icon: "grapes" },
      { id: "cb-whale", name: "Whale", picture: "🐳", icon: "whale" },
      { id: "cb-peacock", name: "Peacock", picture: "🦚", icon: "peacock" },
      { id: "cb-policecar", name: "Police Car", picture: "🚓", icon: "car" },
      { id: "cb-dolphin", name: "Dolphin", picture: "🐬", icon: "fish" },
      { id: "cb-jeans", name: "Blue Jeans", picture: "👖", icon: "block" }
    ]
  },
  {
    id: "orange",
    name: "Orange",
    color: "#EB7B26",
    bg: "#FFF0E3",
    items: [
      { id: "cb-carrot", name: "Carrot", picture: "🥕", icon: "carrot" },
      { id: "cb-orange", name: "Orange", picture: "🍊", icon: "orange" },
      { id: "cb-pumpkin", name: "Pumpkin", picture: "🎃", icon: "pumpkin" },
      { id: "cb-tiger", name: "Tiger", picture: "🐯", icon: "lion" },
      { id: "cb-peach", name: "Peach", picture: "🍑", icon: "orange" },
      { id: "cb-fox", name: "Fox", picture: "🦊", icon: "dog" }
    ]
  },
  {
    id: "purple",
    name: "Purple",
    color: "#8B5CF6",
    bg: "#F1EBFE",
    items: [
      { id: "cb-grapes", name: "Grapes", picture: "🍇", icon: "grapes" },
      { id: "cb-eggplant", name: "Eggplant", picture: "🍆", icon: "onion" },
      { id: "cb-onion", name: "Onion", picture: "🧅", icon: "onion" },
      { id: "cb-octopus", name: "Octopus", picture: "🐙", icon: "fish" },
      { id: "cb-butterfly", name: "Butterfly", picture: "🦋", icon: "flower" },
      { id: "cb-umbrella", name: "Umbrella", picture: "☂️", icon: "umbrella" }
    ]
  }
];

/**
 * Enhanced Color Baskets: 36 recognizable items across 6 colors.
 * Toddlers can drag an item into its matching colored basket OR tap an item then tap the basket.
 */
export default function ColorBasketsView({ resetToken, soundEnabled, onSpeak }) {
  const colorBagRef = useRef([]);
  const itemBagsRef = useRef({});
  const basketRefs = useRef({});

  const drawItemForColor = (basket) => {
    let bag = itemBagsRef.current[basket.id] || [];
    if (bag.length === 0) {
      bag = shuffle(basket.items);
    }
    const chosen = bag.shift();
    itemBagsRef.current[basket.id] = bag;
    return { ...chosen, colorId: basket.id, colorName: basket.name, color: basket.color, bg: basket.bg };
  };

  const buildRound = () => {
    if (colorBagRef.current.length < 3) {
      colorBagRef.current = shuffle(COLOR_BASKETS);
    }
    const baskets = colorBagRef.current.splice(0, 3);
    const items = shuffle(baskets.map((b) => drawItemForColor(b)));
    return { baskets, items };
  };

  const [round, setRound] = useState(() => buildRound());
  const [sortedMap, setSortedMap] = useState({});
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [wiggleBasketId, setWiggleBasketId] = useState(null);
  const [dragState, setDragState] = useState(null);

  const startNextRound = (announce = false) => {
    const next = buildRound();
    setRound(next);
    setSortedMap({});
    setSelectedItemId(next.items[0]?.id || null);
    setWiggleBasketId(null);
    setDragState(null);
    if (announce) {
      playGentleChime(soundEnabled);
      onSpeak("Sort each picture into its matching color basket!", "Match the colors!");
    }
  };

  useEffect(() => {
    colorBagRef.current = [];
    itemBagsRef.current = {};
    startNextRound(false);
  }, [resetToken]);

  const remainingItems = round.items.filter((it) => !sortedMap[it.id]);
  const activeItem =
    remainingItems.find((it) => it.id === selectedItemId) || remainingItems[0] || null;
  const allSorted = remainingItems.length === 0;

  const tryPlaceItem = (item, basketId) => {
    if (!item || sortedMap[item.id]) return;

    if (item.colorId === basketId) {
      const nextSorted = { ...sortedMap, [item.id]: basketId };
      setSortedMap(nextSorted);
      const nextRemaining = round.items.filter((it) => !nextSorted[it.id]);
      setSelectedItemId(nextRemaining[0]?.id || null);

      if (nextRemaining.length === 0) {
        playCelebration(soundEnabled);
        onSpeak(`Yay! Every color is in its basket!`, "All baskets matched!");
      } else {
        playGentleChime(soundEnabled);
        onSpeak(`Yes! ${item.name} goes in the ${item.colorName} basket!`, `${item.colorName} ${item.name}!`);
      }
    } else {
      setWiggleBasketId(`${basketId}-${Date.now()}`);
      playTone(soundEnabled, 370, 0.14, 0, 0.07);
      onSpeak(`Find the ${item.colorName} basket for the ${item.name}!`, `Try the ${item.colorName} basket!`);
    }
  };

  const handleDragStart = (e, item) => {
    if (sortedMap[item.id]) return;
    setSelectedItemId(item.id);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDragState({ item, x: e.clientX, y: e.clientY, moved: false });
  };

  const handleDragMove = (e) => {
    if (!dragState) return;
    setDragState((prev) =>
      prev ? { ...prev, x: e.clientX, y: e.clientY, moved: true } : null
    );
  };

  const handleDragEnd = (e) => {
    if (!dragState) return;
    const { item, moved } = dragState;
    setDragState(null);
    if (!moved) {
      playGentleChime(soundEnabled);
      onSpeak(`${item.name} is ${item.colorName}. Tap the ${item.colorName} basket!`, `${item.colorName} ${item.name}`);
      return;
    }

    // Hit-test baskets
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
        tryPlaceItem(item, basket.id);
        return;
      }
    }
  };

  return (
    <section id="view-baskets" className="view view-baskets active" aria-label="Color Baskets game">
      <div className="game-board">
        <h2 className="game-prompt">
          {allSorted
            ? "Yay! All colors sorted!"
            : activeItem
              ? `Put the ${activeItem.name} in the ${activeItem.colorName} basket!`
              : "Match each picture to its color basket!"}
        </h2>

        <div className="baskets-row">
          {round.baskets.map((basket) => {
            const placedItem = round.items.find((it) => sortedMap[it.id] === basket.id);
            const isWiggling = wiggleBasketId && wiggleBasketId.startsWith(`${basket.id}-`);
            return (
              <button
                key={basket.id}
                ref={(el) => {
                  basketRefs.current[basket.id] = el;
                }}
                type="button"
                className={`color-basket${placedItem ? " is-filled pop-animate" : ""}${isWiggling ? " quiz-wiggle" : ""}`}
                style={{
                  background: basket.bg,
                  borderColor: basket.color
                }}
                aria-label={`${basket.name} basket`}
                onClick={() => {
                  if (activeItem) tryPlaceItem(activeItem, basket.id);
                }}
              >
                <div className="basket-rim" style={{ background: basket.color }}>
                  <span>{basket.name}</span>
                </div>
                <div className="basket-body">
                  {placedItem ? (
                    <PictureArt picture={placedItem.picture} icon={placedItem.icon} size="md" />
                  ) : (
                    <span className="basket-dot" style={{ background: `${basket.color}33` }} />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="baskets-tray">
          {round.items.map((item) => {
            const isSorted = Boolean(sortedMap[item.id]);
            const isSelected = activeItem && activeItem.id === item.id;
            const isDragging = dragState && dragState.item.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`basket-item-tile${isSelected ? " tile-selected" : ""}${isSorted ? " tile-placed" : ""}${isDragging ? " tile-dragging" : ""}`}
                style={{ background: item.bg, borderColor: isSelected ? item.color : undefined }}
                aria-label={`${item.colorName} ${item.name}`}
                onPointerDown={(e) => handleDragStart(e, item)}
                onPointerMove={handleDragMove}
                onPointerUp={handleDragEnd}
                onPointerCancel={() => setDragState(null)}
              >
                <PictureArt picture={item.picture} icon={item.icon} size="md" />
                <span className="basket-item-name">{item.name}</span>
              </button>
            );
          })}
        </div>

        {allSorted && (
          <button
            type="button"
            className="play-again-btn pop-animate"
            onClick={() => startNextRound(true)}
          >
            Next Baskets
          </button>
        )}
      </div>

      {dragState && dragState.moved && (
        <div
          className="drag-ghost basket-drag-ghost"
          style={{ left: dragState.x, top: dragState.y }}
          aria-hidden="true"
        >
          <PictureArt picture={dragState.item.picture} icon={dragState.item.icon} size="md" />
        </div>
      )}
    </section>
  );
}
