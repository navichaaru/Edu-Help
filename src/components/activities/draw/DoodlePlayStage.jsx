import React, { useCallback, useEffect, useRef, useState } from "react";
import { playGentleChime, playTone } from "../../../utils/audio.js";

const DANCE_MELODY_NOTES = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 698.46, 880.0, 698.46,
  523.25, 659.25, 783.99, 1046.5
];

const BODY_TYPES = [
  { id: "friend", label: "Friend", icon: "😊" },
  { id: "car", label: "Car", icon: "🚗" },
  { id: "fly", label: "Fly", icon: "🚀" }
];

/**
 * Interactive Scribumi-inspired play stage where up to 2 drawn doodles come to life.
 * Supports:
 * - Friend / Car / Fly style per doodle (eyes + feet, spinning wheels + beep beep, wings + hover!)
 * - Add / Wake up a second doodle friend
 * - Edit either friend back on the drawing canvas
 * - Lead friends around by tapping, drag friends, tap to greet (and auto-greet when close!)
 * - Calm, controllable Musical Ball play mode
 * - Peekaboo mode (friends hide behind cozy clouds; tap to pop them out!)
 * - Dance Party mode (cheerful gentle melody loop + animated dancing & music notes)
 */
export default function DoodlePlayStage({
  friends,
  soundEnabled,
  onEditFriend,
  onAddFriend,
  onToast
}) {
  const stageRef = useRef(null);
  const draggingRef = useRef(null); // { type: 'friend' | 'ball', id?: number }
  const greetCooldownRef = useRef(0);

  // Initial positions: 1 friend centered, 2 friends side-by-side
  const [positions, setPositions] = useState(() => {
    const map = {};
    friends.forEach((f, idx) => {
      map[f.id] = friends.length === 1 ? { x: 50, y: 54 } : idx === 0 ? { x: 30, y: 54 } : { x: 70, y: 54 };
    });
    return map;
  });

  // Per-friend life style ('friend' | 'car' | 'fly') & horizontal facing direction
  const [bodyTypes, setBodyTypes] = useState(() => {
    const map = {};
    friends.forEach((f) => {
      map[f.id] = f.bodyType || "friend";
    });
    return map;
  });
  const [facingLeft, setFacingLeft] = useState({});
  const [draggingFriendId, setDraggingFriendId] = useState(null);
  const trailCooldownRef = useRef(0);

  // Sync starting positions & pre-selected bodyType when a friend is added or edited
  useEffect(() => {
    setPositions((prev) => {
      const next = { ...prev };
      friends.forEach((f, idx) => {
        if (!next[f.id]) {
          const kind = f.bodyType || "friend";
          const startY = kind === "car" ? 60 : kind === "fly" ? 36 : 54;
          next[f.id] = idx === 0 ? { x: 30, y: startY } : { x: 70, y: startY };
        }
      });
      return next;
    });
    setBodyTypes((prev) => {
      const next = { ...prev };
      friends.forEach((f) => {
        if (f.bodyType) next[f.id] = f.bodyType;
      });
      return next;
    });
  }, [friends]);

  const [selectedId, setSelectedId] = useState(() => friends[friends.length - 1]?.id || null);
  const [hoppingIds, setHoppingIds] = useState({});
  const [sparkles, setSparkles] = useState([]);
  const [activeMode, setActiveMode] = useState("play"); // 'play' | 'ball' | 'peekaboo' | 'dance'

  // Peekaboo state: hidden friend ids
  const [hiddenMap, setHiddenMap] = useState({});

  // Musical ball state (percentage coords + gentle, controllable velocity in %/sec)
  const [ballPos, setBallPos] = useState({ x: 50, y: 66 });
  const ballVelRef = useRef({ vx: 0, vy: 0 });
  const ballPosRef = useRef({ x: 50, y: 66 });
  const ballDragMovedRef = useRef(false);
  const ballLastDragRef = useRef(null);
  const ballKickCooldownRef = useRef(0);
  const positionsRef = useRef(positions);
  useEffect(() => {
    positionsRef.current = positions;
  }, [positions]);

  const getBodyType = useCallback(
    (friendId) => bodyTypes[friendId] || "friend",
    [bodyTypes]
  );

  const spawnEffect = useCallback((xPct, yPct, symbol = "✦") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setSparkles((prev) => [...prev.slice(-14), { id, x: xPct, y: yPct, symbol }]);
    window.setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => s.id !== id));
    }, 950);
  }, []);

  const playActionSound = useCallback(
    (friendId, pitch = 523.25) => {
      const kind = getBodyType(friendId);
      if (kind === "car") {
        // Cheerful little "Beep! Beep!" car horn
        playTone(soundEnabled, 440, 0.11, 0, 0.1);
        playTone(soundEnabled, 554.37, 0.11, 0, 0.08);
        playTone(soundEnabled, 440, 0.12, 0.16, 0.1);
        playTone(soundEnabled, 554.37, 0.12, 0.16, 0.08);
      } else if (kind === "fly") {
        // Soft ascending whoosh chime
        playTone(soundEnabled, 523.25, 0.1, 0, 0.08);
        playTone(soundEnabled, 659.25, 0.1, 0.06, 0.08);
        playTone(soundEnabled, 880.0, 0.14, 0.12, 0.09);
      } else {
        playTone(soundEnabled, pitch, 0.12, 0, 0.1);
        playTone(soundEnabled, pitch * 1.5, 0.14, 0.07, 0.08);
      }
    },
    [getBodyType, soundEnabled]
  );

  const triggerHop = useCallback(
    (friendId, pitch = 523.25) => {
      setHoppingIds((prev) => ({ ...prev, [friendId]: false }));
      requestAnimationFrame(() => {
        setHoppingIds((prev) => ({ ...prev, [friendId]: true }));
      });
      playActionSound(friendId, pitch);
    },
    [playActionSound]
  );

  // Check if two friends meet close together and greet each other
  const checkFriendsGreet = useCallback(
    (posMap) => {
      if (friends.length < 2) return;
      const now = Date.now();
      if (now - greetCooldownRef.current < 1600) return;
      const a = posMap[friends[0].id];
      const b = posMap[friends[1].id];
      if (!a || !b) return;
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < 22) {
        greetCooldownRef.current = now;
        const midX = (a.x + b.x) / 2;
        const midY = (a.y + b.y) / 2 - 12;
        spawnEffect(midX, midY, "♥");
        spawnEffect(midX - 5, midY + 4, "✦");
        spawnEffect(midX + 5, midY + 4, "✦");
        triggerHop(friends[0].id, 587.33);
        triggerHop(friends[1].id, 783.99);
        if (onToast) onToast("Hello, friend!");
      }
    },
    [friends, onToast, spawnEffect, triggerHop]
  );

  // Gentle musical dance melody loop
  useEffect(() => {
    if (activeMode !== "dance") return undefined;
    let step = 0;
    const timer = window.setInterval(() => {
      const note = DANCE_MELODY_NOTES[step % DANCE_MELODY_NOTES.length];
      playTone(soundEnabled, note, 0.22, 0, 0.07);
      const first = friends[step % friends.length];
      if (first && positionsRef.current[first.id]) {
        const p = positionsRef.current[first.id];
        spawnEffect(p.x + (Math.random() - 0.5) * 14, p.y - 16, step % 2 === 0 ? "♪" : "♫");
      }
      step += 1;
    }, 420);
    return () => window.clearInterval(timer);
  }, [activeMode, friends, soundEnabled, spawnEffect]);

  // Gentle, frame-rate independent musical ball physics (slow, floaty, settles calmly)
  useEffect(() => {
    if (activeMode !== "ball") return undefined;
    let rafId = null;
    let lastTime = performance.now();
    const FLOOR_Y = 72;
    const GRAVITY = 28; // % per second^2 (soft balloon-like drop)

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (draggingRef.current?.type !== "ball") {
        let { x, y } = ballPosRef.current;
        let { vx, vy } = ballVelRef.current;
        const isMoving = Math.abs(vx) > 0.3 || Math.abs(vy) > 0.3 || y < FLOOR_Y - 0.2;

        if (isMoving) {
          vy += GRAVITY * dt;
          x += vx * dt;
          y += vy * dt;

          // Gentle air drag
          vx *= Math.pow(0.86, dt * 6);
          vy *= Math.pow(0.96, dt * 6);

          // Soft wall bounces
          if (x < 8) {
            x = 8;
            vx = Math.abs(vx) * 0.6;
          } else if (x > 92) {
            x = 92;
            vx = -Math.abs(vx) * 0.6;
          }

          // Soft floor bounce that naturally slows down and rests
          if (y >= FLOOR_Y) {
            y = FLOOR_Y;
            if (Math.abs(vy) > 8) {
              vy = -vy * 0.52;
              vx *= 0.8;
              playTone(soundEnabled, 329.63, 0.08, 0, 0.05);
            } else {
              vy = 0;
              vx *= 0.72;
              if (Math.abs(vx) < 0.8) vx = 0;
            }
          }

          // Soft ceiling
          if (y < 14) {
            y = 14;
            vy = Math.abs(vy) * 0.45;
          }

          // Gentle nudge when ball meets a doodle friend (with cooldown)
          const nowMs = Date.now();
          if (nowMs - ballKickCooldownRef.current > 650) {
            friends.forEach((f, idx) => {
              const fp = positionsRef.current[f.id];
              if (!fp) return;
              const dist = Math.hypot(x - fp.x, y - fp.y);
              if (dist < 15) {
                ballKickCooldownRef.current = nowMs;
                const nx = (x - fp.x) / Math.max(1, dist);
                vx = Math.max(-18, Math.min(18, nx * 16));
                vy = -22;
                triggerHop(f.id, idx === 0 ? 523.25 : 659.25);
                spawnEffect(x, y, "★");
              }
            });
          }

          ballPosRef.current = { x, y };
          ballVelRef.current = { vx, vy };
          setBallPos({ x, y });
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [activeMode, friends, soundEnabled, spawnEffect, triggerHop]);

  const toPct = (clientX, clientY) => {
    if (!stageRef.current) return { x: 50, y: 50 };
    const rect = stageRef.current.getBoundingClientRect();
    return {
      x: Math.max(10, Math.min(90, ((clientX - rect.left) / rect.width) * 100)),
      y: Math.max(16, Math.min(76, ((clientY - rect.top) / rect.height) * 100))
    };
  };

  const handleStagePointerDown = (e) => {
    if (activeMode === "peekaboo") return;
    const pt = toPct(e.clientX, e.clientY);
    const targetId = selectedId || friends[0]?.id;
    if (!targetId) return;

    const kind = getBodyType(targetId);
    const currentPos = positionsRef.current[targetId];
    if (currentPos && Math.abs(pt.x - currentPos.x) > 1.5) {
      setFacingLeft((prev) => ({ ...prev, [targetId]: pt.x < currentPos.x }));
    }

    // Cars glide smoothly along the lower road; flyers float higher in the sky
    const dest =
      kind === "car"
        ? { x: pt.x, y: 60 }
        : kind === "fly"
          ? { x: pt.x, y: Math.min(48, pt.y) }
          : pt;

    setPositions((prev) => {
      const next = { ...prev, [targetId]: dest };
      checkFriendsGreet(next);
      return next;
    });

    const fx = activeMode === "dance" ? "♪" : kind === "car" ? "💨" : kind === "fly" ? "✨" : "✦";
    spawnEffect(dest.x, dest.y, fx);
    triggerHop(targetId, targetId === friends[0]?.id ? 523.25 : 659.25);
  };

  const handleFriendPointerDown = (e, friend, idx) => {
    e.stopPropagation();
    setSelectedId(friend.id);

    if (activeMode === "peekaboo" && hiddenMap[friend.id]) {
      setHiddenMap((prev) => ({ ...prev, [friend.id]: false }));
      const p = positions[friend.id] || { x: 50, y: 54 };
      spawnEffect(p.x, p.y - 10, "★");
      triggerHop(friend.id, idx === 0 ? 587.33 : 783.99);
      if (onToast) onToast(`Peekaboo, ${friend.name}!`);
      return;
    }

    draggingRef.current = { type: "friend", id: friend.id };
    setDraggingFriendId(friend.id);
    triggerHop(friend.id, idx === 0 ? 523.25 : 659.25);
  };

  const handleBallPointerDown = (e) => {
    e.stopPropagation();
    draggingRef.current = { type: "ball" };
    ballDragMovedRef.current = false;
    ballLastDragRef.current = { x: ballPosRef.current.x, y: ballPosRef.current.y, t: performance.now() };
    ballVelRef.current = { vx: 0, vy: 0 };
    playTone(soundEnabled, 659.25, 0.1, 0, 0.08);
  };

  const handleStagePointerMove = (e) => {
    if (!draggingRef.current) return;
    const pt = toPct(e.clientX, e.clientY);
    if (draggingRef.current.type === "ball") {
      const prev = ballLastDragRef.current;
      const now = performance.now();
      if (prev) {
        const dt = Math.max(0.016, (now - prev.t) / 1000);
        if (Math.hypot(pt.x - prev.x, pt.y - prev.y) > 0.6) {
          ballDragMovedRef.current = true;
        }
        const rawVx = (pt.x - prev.x) / dt;
        const rawVy = (pt.y - prev.y) / dt;
        ballVelRef.current = {
          vx: Math.max(-28, Math.min(28, rawVx * 0.45)),
          vy: Math.max(-28, Math.min(28, rawVy * 0.45))
        };
      }
      ballLastDragRef.current = { x: pt.x, y: pt.y, t: now };
      ballPosRef.current = pt;
      setBallPos(pt);
    } else if (draggingRef.current.type === "friend") {
      const fId = draggingRef.current.id;
      const prevPos = positionsRef.current[fId];
      if (prevPos && Math.abs(pt.x - prevPos.x) > 0.8) {
        setFacingLeft((prev) => ({ ...prev, [fId]: pt.x < prevPos.x }));
      }
      const kind = getBodyType(fId);
      if (kind === "car" || kind === "fly") {
        const now = Date.now();
        if (now - trailCooldownRef.current > 140) {
          trailCooldownRef.current = now;
          spawnEffect(pt.x, kind === "car" ? pt.y + 8 : pt.y + 6, kind === "car" ? "💨" : "✨");
        }
      }
      setPositions((prev) => {
        const next = { ...prev, [fId]: pt };
        checkFriendsGreet(next);
        return next;
      });
    }
  };

  const handleStagePointerUp = () => {
    if (draggingRef.current?.type === "ball") {
      if (!ballDragMovedRef.current) {
        ballVelRef.current = { vx: 0, vy: -26 };
        spawnEffect(ballPosRef.current.x, ballPosRef.current.y, "★");
      }
    }
    draggingRef.current = null;
    ballLastDragRef.current = null;
    setDraggingFriendId(null);
  };

  const handleSelectBodyType = (typeId) => {
    const targetId = selectedId || friends[0]?.id;
    if (!targetId) return;
    setBodyTypes((prev) => ({ ...prev, [targetId]: typeId }));

    if (typeId === "car") {
      setPositions((prev) => ({
        ...prev,
        [targetId]: { ...(prev[targetId] || { x: 50, y: 60 }), y: 60 }
      }));
      playTone(soundEnabled, 440, 0.1, 0, 0.09);
      playTone(soundEnabled, 554.37, 0.12, 0.13, 0.09);
      if (onToast) onToast("Beep beep! Your drawing is a car!");
    } else if (typeId === "fly") {
      setPositions((prev) => ({
        ...prev,
        [targetId]: { ...(prev[targetId] || { x: 50, y: 38 }), y: 36 }
      }));
      playTone(soundEnabled, 587.33, 0.1, 0, 0.08);
      playTone(soundEnabled, 880, 0.14, 0.08, 0.09);
      if (onToast) onToast("Whoosh! Your drawing can fly!");
    } else {
      playGentleChime(soundEnabled);
      if (onToast) onToast("Back to a happy friend!");
    }
  };

  const toggleMode = (mode) => {
    setActiveMode(mode);
    if (mode === "ball") {
      ballPosRef.current = { x: 50, y: 66 };
      ballVelRef.current = { vx: 0, vy: 0 };
      setBallPos({ x: 50, y: 66 });
      playGentleChime(soundEnabled);
      if (onToast) onToast("Tap or drag the musical ball!");
    } else if (mode === "peekaboo") {
      const nextHidden = {};
      friends.forEach((f) => {
        nextHidden[f.id] = true;
      });
      setHiddenMap(nextHidden);
      playTone(soundEnabled, 440, 0.14, 0, 0.08);
      if (onToast) onToast("Where did your friends go? Tap the clouds!");
    } else if (mode === "dance") {
      setHiddenMap({});
      playGentleChime(soundEnabled);
      if (onToast) onToast("Dance party! Tap anywhere to join in!");
    } else {
      setHiddenMap({});
      if (onToast) onToast("Tap a friend to say hello!");
    }
  };

  const activeTargetId = selectedId || friends[0]?.id;
  const activeBodyType = getBodyType(activeTargetId);

  const modeHint =
    activeMode === "ball"
      ? "Drag or tap the musical ball!"
      : activeMode === "peekaboo"
        ? "Tap a cloud to play Peekaboo!"
        : activeMode === "dance"
          ? "Dancing to the gentle tune!"
          : activeBodyType === "car"
            ? "Tap anywhere to drive — beep beep!"
            : activeBodyType === "fly"
              ? "Tap anywhere in the sky to fly!"
              : friends.length === 1
                ? "Tap anywhere to lead your friend, or switch to Car / Fly!"
                : "Drag your friends close together to say hello!";

  return (
    <div
      ref={stageRef}
      className={`doodle-play-stage${activeMode === "dance" ? " is-dance-mode" : ""}`}
      role="region"
      aria-label="Your drawings came to life!"
      onPointerDown={handleStagePointerDown}
      onPointerMove={handleStagePointerMove}
      onPointerUp={handleStagePointerUp}
      onPointerCancel={handleStagePointerUp}
    >
      {/* Floating sparkles, hearts, puffs & music notes */}
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="doodle-sparkle"
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
          aria-hidden="true"
        >
          {s.symbol}
        </span>
      ))}

      {/* Musical bouncing ball */}
      {activeMode === "ball" && (
        <button
          type="button"
          className="doodle-musical-ball"
          style={{ left: `${ballPos.x}%`, top: `${ballPos.y}%` }}
          aria-label="Musical ball"
          onPointerDown={handleBallPointerDown}
        >
          🎵
        </button>
      )}

      {/* Living Doodle Friends */}
      {friends.map((friend, idx) => {
        const pos = positions[friend.id] || { x: idx === 0 ? 30 : 70, y: 54 };
        const isHidden = activeMode === "peekaboo" && hiddenMap[friend.id];
        const isHopping = Boolean(hoppingIds[friend.id]);
        const isSelected = selectedId === friend.id;
        const kind = getBodyType(friend.id);
        const isFlipped = Boolean(facingLeft[friend.id]);

        return (
          <div
            key={friend.id}
            className={`doodle-creature is-type-${kind}${draggingFriendId === friend.id ? " is-dragging" : ""}${isHopping ? " is-hopping" : ""}${activeMode === "dance" ? " is-dancing" : ""}${isSelected && friends.length > 1 ? " is-selected" : ""}`}
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            onPointerDown={(e) => handleFriendPointerDown(e, friend, idx)}
            onAnimationEnd={() => setHoppingIds((prev) => ({ ...prev, [friend.id]: false }))}
          >
            {isHidden ? (
              <div className="doodle-peekaboo-cloud" aria-label={`Hidden ${friend.name}`}>
                <span className="peekaboo-cloud-emoji">☁️</span>
                <span className="peekaboo-cloud-label">Tap!</span>
              </div>
            ) : (
              <>
                <div className={`doodle-body-wrap${isFlipped && kind !== "friend" ? " is-flipped" : ""}`}>
                  {kind === "friend" && (
                    <div className="doodle-eyes" aria-hidden="true">
                      <span className="doodle-eye">
                        <span className="doodle-pupil" />
                      </span>
                      <span className="doodle-eye">
                        <span className="doodle-pupil" />
                      </span>
                    </div>
                  )}

                  {kind === "fly" && (
                    <div className="doodle-wings" aria-hidden="true">
                      <span className="doodle-wing doodle-wing-left" />
                      <span className="doodle-wing doodle-wing-right" />
                    </div>
                  )}

                  <img
                    src={friend.cutout}
                    alt={friend.name}
                    className="doodle-sprite"
                    draggable={false}
                  />

                  {kind === "friend" && (
                    <div className="doodle-feet" aria-hidden="true">
                      <span className="doodle-foot doodle-foot-left" />
                      <span className="doodle-foot doodle-foot-right" />
                    </div>
                  )}

                  {kind === "car" && (
                    <div className="doodle-wheels" aria-hidden="true">
                      <span className="doodle-wheel" />
                      <span className="doodle-wheel" />
                    </div>
                  )}

                  {kind === "fly" && (
                    <div className="doodle-jet-glow" aria-hidden="true">
                      🔥
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  className="doodle-friend-edit-chip"
                  aria-label={`Edit ${friend.name}`}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    onEditFriend(friend.id);
                  }}
                >
                  ✏️ {friend.name}
                </button>
              </>
            )}
          </div>
        );
      })}

      {/* Bottom play activity bar */}
      <div className="doodle-play-toolbar" onPointerDown={(e) => e.stopPropagation()}>
        <span className="doodle-play-hint">{modeHint}</span>

        <div className="doodle-play-buttons">
          <div className="doodle-type-pills" role="group" aria-label="Doodle style">
            {BODY_TYPES.map((bt) => (
              <button
                key={bt.id}
                type="button"
                className={`pill-btn draw-action-btn doodle-type-btn${activeBodyType === bt.id ? " is-doodle-type-active" : ""}`}
                onClick={() => handleSelectBodyType(bt.id)}
              >
                <span aria-hidden="true">{bt.icon}</span>
                <span>{bt.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`pill-btn draw-action-btn${activeMode === "play" ? " is-doodle-mode-active" : ""}`}
            onClick={() => toggleMode("play")}
          >
            👋 Play
          </button>
          <button
            type="button"
            className={`pill-btn draw-action-btn${activeMode === "ball" ? " is-doodle-mode-active" : ""}`}
            onClick={() => toggleMode("ball")}
          >
            ⚽ Ball
          </button>
          <button
            type="button"
            className={`pill-btn draw-action-btn${activeMode === "peekaboo" ? " is-doodle-mode-active" : ""}`}
            onClick={() => toggleMode("peekaboo")}
          >
            🙈 Peekaboo
          </button>
          <button
            type="button"
            className={`pill-btn draw-action-btn${activeMode === "dance" ? " is-doodle-mode-active" : ""}`}
            onClick={() => toggleMode("dance")}
          >
            🎵 Dance
          </button>

          {friends.length < 2 && (
            <button
              id="btn-add-friend"
              type="button"
              className="pill-btn draw-action-btn draw-wake-btn"
              onClick={onAddFriend}
            >
              ＋ Add Friend
            </button>
          )}

          <button
            type="button"
            className="pill-btn draw-action-btn"
            onClick={() => onEditFriend(selectedId || friends[0]?.id)}
          >
            ✏️ Edit
          </button>
        </div>
      </div>
    </div>
  );
}
