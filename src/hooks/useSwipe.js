import { useRef } from "react";

/**
 * Reusable horizontal touch swipe hook for tablet/touch browsing.
 */
export function useSwipe({ onSwipeLeft, onSwipeRight, threshold = 55 }) {
  const startRef = useRef(null);

  const onTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    startRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const onTouchEnd = (e) => {
    if (!startRef.current || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - startRef.current.x;
    const dy = e.changedTouches[0].clientY - startRef.current.y;
    startRef.current = null;

    if (Math.abs(dx) > threshold && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) onSwipeLeft?.();
      else onSwipeRight?.();
    }
  };

  return { onTouchStart, onTouchEnd };
}
