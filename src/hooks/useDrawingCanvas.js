import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Reusable high-DPI pointer drawing canvas hook with orientation-safe resizing,
 * continuous smooth strokes (mouse, trackpad, finger, stylus), and localStorage persistence.
 */
export function useDrawingCanvas({ storageKey, color, brushSize, isEraser }) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const activePointerIdRef = useRef(null);
  const lastPointRef = useRef(null);
  const hasDrawingRef = useRef(false);
  const dprRef = useRef(1);

  const [hasDrawing, setHasDrawing] = useState(false);

  const styleRef = useRef({ color, brushSize, isEraser });
  useEffect(() => {
    styleRef.current = { color, brushSize, isEraser };
  }, [color, brushSize, isEraser]);

  const fillWhite = useCallback((canvas, ctx) => {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  }, []);

  const drawDataUrlContained = useCallback((dataUrl) => {
    const canvas = canvasRef.current;
    if (!canvas || !dataUrl) return;
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.onload = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height || !img.width || !img.height) return;
      const scale = Math.min(rect.width / img.width, rect.height / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const dx = (rect.width - drawW) / 2;
      const dy = (rect.height - drawH) / 2;
      ctx.save();
      ctx.setTransform(dprRef.current, 0, 0, dprRef.current, 0, 0);
      ctx.drawImage(img, dx, dy, drawW, drawH);
      ctx.restore();
      hasDrawingRef.current = true;
      setHasDrawing(true);
    };
    img.src = dataUrl;
  }, []);

  const resizeCanvas = useCallback(
    (restoreFromStorage) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;

      let snapshot = null;
      if (canvas.width > 0 && canvas.height > 0 && hasDrawingRef.current) {
        try {
          snapshot = canvas.toDataURL("image/png");
        } catch (_) {}
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dprRef.current = dpr;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);

      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fillWhite(canvas, ctx);

      if (snapshot) {
        drawDataUrlContained(snapshot);
      } else if (restoreFromStorage && storageKey) {
        try {
          const saved = localStorage.getItem(storageKey);
          if (saved) drawDataUrlContained(saved);
        } catch (_) {}
      }
    },
    [drawDataUrlContained, fillWhite, storageKey]
  );

  // Native pointer + touch listeners directly on the canvas so dragging never drops
  // or gets cancelled prematurely by synthetic events or passive touch scrolling.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const raf = requestAnimationFrame(() => resizeCanvas(true));

    const getPoint = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const configureCtx = (ctx) => {
      const { color: c, brushSize: size, isEraser: erasing } = styleRef.current;
      ctx.setTransform(dprRef.current, 0, 0, dprRef.current, 0, 0);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = erasing ? "#FFFFFF" : c;
      ctx.fillStyle = erasing ? "#FFFFFF" : c;
      ctx.lineWidth = erasing ? size * 1.65 : size;
    };

    const handlePointerDown = (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();

      isDrawingRef.current = true;
      activePointerIdRef.current = e.pointerId;

      const pt = getPoint(e.clientX, e.clientY);
      lastPointRef.current = pt;

      const ctx = canvas.getContext("2d");
      configureCtx(ctx);
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();

      if (!hasDrawingRef.current) {
        hasDrawingRef.current = true;
        setHasDrawing(true);
      }
    };

    const handlePointerMove = (e) => {
      if (!isDrawingRef.current) return;
      if (activePointerIdRef.current !== null && e.pointerId !== activePointerIdRef.current) return;
      if (e.pointerType === "mouse" && e.buttons === 0) {
        finishStroke();
        return;
      }
      e.preventDefault();

      const pt = getPoint(e.clientX, e.clientY);
      const last = lastPointRef.current || pt;

      const ctx = canvas.getContext("2d");
      configureCtx(ctx);
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();

      lastPointRef.current = pt;
    };

    const finishStroke = () => {
      if (!isDrawingRef.current) return;
      isDrawingRef.current = false;
      activePointerIdRef.current = null;
      lastPointRef.current = null;
      if (storageKey) {
        try {
          localStorage.setItem(storageKey, canvas.toDataURL("image/png"));
        } catch (_) {}
      }
    };

    const preventTouchScroll = (e) => {
      if (e.cancelable) e.preventDefault();
    };

    let resizeTimer = null;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => resizeCanvas(false), 120);
    };

    canvas.addEventListener("pointerdown", handlePointerDown, { passive: false });
    window.addEventListener("pointermove", handlePointerMove, { passive: false });
    window.addEventListener("pointerup", finishStroke);
    window.addEventListener("pointercancel", finishStroke);
    canvas.addEventListener("touchstart", preventTouchScroll, { passive: false });
    canvas.addEventListener("touchmove", preventTouchScroll, { passive: false });
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      canvas.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", finishStroke);
      window.removeEventListener("pointercancel", finishStroke);
      canvas.removeEventListener("touchstart", preventTouchScroll);
      canvas.removeEventListener("touchmove", preventTouchScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [resizeCanvas, storageKey]);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      fillWhite(canvas, canvas.getContext("2d"));
    }
    hasDrawingRef.current = false;
    setHasDrawing(false);
    if (storageKey) {
      try {
        localStorage.removeItem(storageKey);
      } catch (_) {}
    }
  }, [fillWhite, storageKey]);

  return {
    canvasRef,
    hasDrawing,
    clearCanvas,
    canvasProps: {}
  };
}
