import React, { useEffect, useRef, useState } from "react";
import { CATEGORIES } from "../../data/learningData.js";
import { playCelebration, playGentleChime } from "../../utils/audio.js";
import { PictureArt } from "../ui/Illustration.jsx";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const HOUSE_FRIENDS = [...CATEGORIES.animals.items, ...CATEGORIES.birds.items];
const SLOT_COUNT = 5;

const WINDOW_STYLES = [
  { id: "win-1", label: "Top left window", shutterColor: "#E65F5C", kind: "window" },
  { id: "win-2", label: "Top right window", shutterColor: "#3B82C4", kind: "window" },
  { id: "win-3", label: "Bottom left window", shutterColor: "#3E9C67", kind: "window" },
  { id: "door", label: "Front door", shutterColor: "#D98A00", kind: "door" },
  { id: "win-4", label: "Bottom right window", shutterColor: "#8B5CF6", kind: "window" }
];

/**
 * Peekaboo House: a cozy cottage with 4 windows and a door.
 * Tap any closed window or door to say peekaboo to a surprise animal or bird!
 */
export default function PeekabooHouseView({ resetToken, soundEnabled, onSpeak }) {
  const bagRef = useRef([]);

  const drawHouseFriends = () => {
    if (bagRef.current.length < SLOT_COUNT) {
      bagRef.current = shuffle(HOUSE_FRIENDS);
    }
    return bagRef.current.splice(0, SLOT_COUNT);
  };

  const [friends, setFriends] = useState(() => drawHouseFriends());
  const [opened, setOpened] = useState({});

  const dealFreshHouse = (announce = false) => {
    setFriends(drawHouseFriends());
    setOpened({});
    if (announce) {
      playGentleChime(soundEnabled);
      onSpeak("Knock knock! Tap a window to say peekaboo!", "Tap a window!");
    }
  };

  useEffect(() => {
    bagRef.current = [];
    dealFreshHouse(false);
  }, [resetToken]);

  const openedCount = Object.keys(opened).length;
  const allOpened = openedCount === SLOT_COUNT;

  const handleSpotTap = (idx) => {
    const friend = friends[idx];
    if (!friend) return;

    if (opened[idx]) {
      playGentleChime(soundEnabled);
      onSpeak(friend.spoken, friend.name);
      return;
    }

    const nextOpened = { ...opened, [idx]: true };
    setOpened(nextOpened);

    if (Object.keys(nextOpened).length === SLOT_COUNT) {
      playCelebration(soundEnabled);
      onSpeak(`Peekaboo! Hello ${friend.name}! You found all five friends!`, `All 5 friends found!`);
    } else {
      playGentleChime(soundEnabled);
      onSpeak(`Peekaboo! Hello, ${friend.name}!`, `Peekaboo! ${friend.name}!`);
    }
  };

  return (
    <section id="view-peekaboo" className="view view-peekaboo active" aria-label="Peekaboo House">
      <h2 className="game-prompt">
        {allOpened ? "Yay! Everyone said hello!" : "Knock, knock! Tap a window or door!"}
      </h2>

      <div className="peekaboo-house-wrap">
        <div className="peekaboo-roof" aria-hidden="true">
          <div className="peekaboo-chimney" />
          <span className="peekaboo-roof-sun">☀️</span>
        </div>

        <div className="peekaboo-walls">
          {WINDOW_STYLES.map((slot, idx) => {
            const friend = friends[idx];
            const isOpen = Boolean(opened[idx]);
            return (
              <button
                key={slot.id}
                type="button"
                className={`peekaboo-slot peekaboo-${slot.kind}${isOpen ? " is-open pop-animate" : ""}`}
                style={{
                  background: isOpen ? friend.bg : slot.shutterColor,
                  borderColor: isOpen ? friend.color : "rgba(255,255,255,0.65)"
                }}
                aria-label={isOpen ? `${friend.name} is peeking out` : `${slot.label}, tap to open`}
                onClick={() => handleSpotTap(idx)}
              >
                {isOpen ? (
                  <div className="peekaboo-friend">
                    <PictureArt picture={friend.picture} icon={friend.icon} size="md" />
                    <span className="peekaboo-friend-name" style={{ color: friend.color }}>
                      {friend.name}
                    </span>
                  </div>
                ) : (
                  <div className="peekaboo-closed" aria-hidden="true">
                    {slot.kind === "door" ? (
                      <>
                        <span className="door-knob" />
                        <span className="peekaboo-knock">Tap!</span>
                      </>
                    ) : (
                      <>
                        <span className="window-pane-cross" />
                        <span className="peekaboo-knock">?</span>
                      </>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {allOpened && (
        <button
          type="button"
          className="play-again-btn pop-animate"
          onClick={() => dealFreshHouse(true)}
        >
          New Friends
        </button>
      )}
    </section>
  );
}
