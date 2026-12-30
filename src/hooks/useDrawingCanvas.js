import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Reusable high-DPI pointer drawing canvas hook with orientation-safe resizing,
 * continuous smooth strokes (mouse, trackpad, finger, stylus),
 * distinct tool styles (pencil, pen, brush, eraser), and auto-save callbacks.
 */
export function useDrawingCanvas({
  initialDataUrl = null,
  color,
  brushSize,
  tool = "pen",
  onStrokeEnd
}) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const activePointerIdRef = useRef(null);
  const lastPointRef = useRef(null);
  const hasDrawingRef = useRef(false);
  const dprRef = useRef(1);

  const [hasDrawing, setHasDrawing] = useState(Boolean(initialDataUrl));

  const styleRef = useRef({ color, brushSize, tool });
  useEffect(() => {
    styleRef.current = { color, brushSize, tool };
  }, [color, brushSize, tool]);

  const onStrokeEndRef = useRef(onStrokeEnd);
  useEffect(() => {
    onStrokeEndRef.current = onStrokeEnd;
  }, [onStrokeEnd]);

  const initialUrlRef = useRef(initialDataUrl);

  const fillWhite = useCallback((canvas, ctx) => {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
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
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      ctx.drawImage(img, dx, dy, drawW, drawH);
      ctx.restore();
      hasDrawingRef.current = true;
      setHasDrawing(true);
    };
    img.src = dataUrl;
  }, []);

  const resizeCanvas = useCallback(
    (restoreInitial) => {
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
      } else if (restoreInitial && initialUrlRef.current) {
        drawDataUrlContained(initialUrlRef.current);
      }
    },
    [drawDataUrlContained, fillWhite]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const raf = requestAnimationFrame(() => resizeCanvas(true));

    const getPoint = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const configureCtx = (ctx) => {
      const { color: c, brushSize: size, tool: activeTool } = styleRef.current;
      ctx.setTransform(dprRef.current, 0, 0, dprRef.current, 0, 0);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.shadowBlur = 0;

      if (activeTool === "eraser") {
        ctx.globalAlpha = 1;
        ctx.strokeStyle = "#FFFFFF";
        ctx.fillStyle = "#FFFFFF";
        ctx.lineWidth = size * 1.65;
      } else if (activeTool === "pencil") {
        // Fine, gently textured graphite-like pencil stroke
        ctx.globalAlpha = 0.7;
        ctx.strokeStyle = c;
        ctx.fillStyle = c;
        ctx.lineWidth = Math.max(2, size * 0.4);
      } else if (activeTool === "brush") {
        // Wide, soft painterly brush stroke
        ctx.globalAlpha = 0.85;
        ctx.strokeStyle = c;
        ctx.fillStyle = c;
        ctx.lineWidth = size * 1.38;
        ctx.shadowColor = c;
        ctx.shadowBlur = Math.max(3, size * 0.25);
      } else {
        // Crisp, smooth solid ink pen
        ctx.globalAlpha = 1;
        ctx.strokeStyle = c;
        ctx.fillStyle = c;
        ctx.lineWidth = Math.max(3, size * 0.65);
      }
    };

    const handlePointerDown = (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();

      isDrawingRef.current = true;
      activePointerIdRef.current = e.pointerId;

      const pt = getPoint(e.clientX, e.clientY);
      lastPointRef.current = pt;

      const ctx = canvas.getContext("2d");
      ctx.save();
      configureCtx(ctx);
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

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
      ctx.save();
      configureCtx(ctx);
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();

      // Extra subtle grain stipple for pencil feel
      if (styleRef.current.tool === "pencil") {
        ctx.globalAlpha = 0.28;
        ctx.beginPath();
        ctx.moveTo(last.x + 1.2, last.y - 0.8);
        ctx.lineTo(pt.x + 1.2, pt.y - 0.8);
        ctx.stroke();
      }
      ctx.restore();

      lastPointRef.current = pt;
    };

    const finishStroke = () => {
      if (!isDrawingRef.current) return;
      isDrawingRef.current = false;
      activePointerIdRef.current = null;
      lastPointRef.current = null;
      if (onStrokeEndRef.current) {
        try {
          onStrokeEndRef.current(canvas.toDataURL("image/png"));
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
  }, [resizeCanvas]);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      fillWhite(canvas, canvas.getContext("2d"));
    }
    hasDrawingRef.current = false;
    setHasDrawing(false);
  }, [fillWhite]);

  const loadDataUrl = useCallback(
    (dataUrl) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      fillWhite(canvas, canvas.getContext("2d"));
      if (dataUrl) {
        hasDrawingRef.current = false;
        drawDataUrlContained(dataUrl);
      } else {
        hasDrawingRef.current = false;
        setHasDrawing(false);
      }
    },
    [drawDataUrlContained, fillWhite]
  );

  const exportDataUrl = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !hasDrawingRef.current) return null;
    try {
      return canvas.toDataURL("image/png");
    } catch (_) {
      return null;
    }
  }, []);

  return {
    canvasRef,
    hasDrawing,
    clearCanvas,
    loadDataUrl,
    exportDataUrl,
    canvasProps: {}
  };
}
