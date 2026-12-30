/**
 * Tablet toddler-proofing helpers:
 * - Blocks accidental pinch-to-zoom, multi-touch zoom, Ctrl+wheel zoom, and long-press context menus.
 * - Provides safe cross-browser Fullscreen API helpers for tablets and desktops.
 */

export function installZoomAndGestureLock() {
  const preventGesture = (e) => {
    e.preventDefault();
  };

  const preventMultiTouch = (e) => {
    if (e.touches && e.touches.length > 1) {
      e.preventDefault();
    }
  };

  const preventCtrlWheel = (e) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
    }
  };

  const preventZoomKeys = (e) => {
    if ((e.ctrlKey || e.metaKey) && (e.key === "+" || e.key === "-" || e.key === "=" || e.key === "0")) {
      e.preventDefault();
    }
  };

  const preventContextMenu = (e) => {
    e.preventDefault();
  };

  document.addEventListener("gesturestart", preventGesture, { passive: false });
  document.addEventListener("gesturechange", preventGesture, { passive: false });
  document.addEventListener("gestureend", preventGesture, { passive: false });
  document.addEventListener("touchstart", preventMultiTouch, { passive: false });
  document.addEventListener("touchmove", preventMultiTouch, { passive: false });
  window.addEventListener("wheel", preventCtrlWheel, { passive: false });
  window.addEventListener("keydown", preventZoomKeys);
  document.addEventListener("contextmenu", preventContextMenu);

  return () => {
    document.removeEventListener("gesturestart", preventGesture);
    document.removeEventListener("gesturechange", preventGesture);
    document.removeEventListener("gestureend", preventGesture);
    document.removeEventListener("touchstart", preventMultiTouch);
    document.removeEventListener("touchmove", preventMultiTouch);
    window.removeEventListener("wheel", preventCtrlWheel);
    window.removeEventListener("keydown", preventZoomKeys);
    document.removeEventListener("contextmenu", preventContextMenu);
  };
}

export function isFullscreenSupported() {
  if (typeof document === "undefined") return false;
  const el = document.documentElement;
  return Boolean(
    document.fullscreenEnabled ||
      document.webkitFullscreenEnabled ||
      el.requestFullscreen ||
      el.webkitRequestFullscreen
  );
}

export function isDocumentFullscreen() {
  if (typeof document === "undefined") return false;
  return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
}

export async function toggleFullscreen() {
  if (typeof document === "undefined") return false;
  try {
    if (isDocumentFullscreen()) {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
      return false;
    }
    const el = document.documentElement;
    if (el.requestFullscreen) {
      await el.requestFullscreen();
      return true;
    }
    if (el.webkitRequestFullscreen) {
      el.webkitRequestFullscreen();
      return true;
    }
  } catch (_) {
    // Some mobile browsers (such as iPhone Safari) disallow programmatic fullscreen.
  }
  return isDocumentFullscreen();
}
