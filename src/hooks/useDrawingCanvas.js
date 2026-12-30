import { useCallback, useEffect, useRef, useState } from "react";

const MAX_UNDO_STEPS = 20;

/**
 * Draw a decorative stamp shape centered at (x, y).
 */
function drawStampShape(ctx, stamp, x, y, size, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;

  if (stamp === "dot") {
    ctx.beginPath();
    ctx.arc(x, y, size * 0.72, 0, Math.PI * 2);
    ctx.fill();
  } else if (stamp === "star") {
    const outer = size * 1.15;
    const inner = size * 0.48;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const angle = (Math.PI / 5) * i - Math.PI / 2;
      const px = x + Math.cos(angle) * r;
      const py = y + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  } else if (stamp === "heart") {
    const s = size * 0.95;
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.65);
    ctx.bezierCurveTo(x - s * 1.2, y - s * 0.05, x - s * 0.75, y - s * 1.05, x, y - s * 0.32);
    ctx.bezierCurveTo(x + s * 0.75, y - s * 1.05, x + s * 1.2, y - s * 0.05, x, y + s * 0.65);
    ctx.closePath();
    ctx.fill();
  } else if (stamp === "flower") {
    const petalDist = size * 0.58;
    const petalR = size * 0.46;
    for (let i = 0; i < 5; i++) {
      const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
      ctx.beginPath();
      ctx.arc(
        x + Math.cos(angle) * petalDist,
        y + Math.sin(angle) * petalDist,
        petalR,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
    ctx.fillStyle = "#FFD13B";
    ctx.beginPath();
    ctx.arc(x, y, size * 0.36, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Compute mirrored coordinates for 1 (off), 2 (left-right), or 4 (quadrant) symmetry.
 */
function getMirroredPoints(pt, w, h, mirrorMode) {
  const pts = [{ x: pt.x, y: pt.y }];
  if (mirrorMode === 2 || mirrorMode === 4) {
    pts.push({ x: w - pt.x, y: pt.y });
  }
  if (mirrorMode === 4) {
    pts.push({ x: pt.x, y: h - pt.y });
    pts.push({ x: w - pt.x, y: h - pt.y });
  }
  return pts;
}

/**
 * Render a single unmistakable stroke segment for pencil, pen, brush, or eraser.
 */
function drawStrokeSegment(ctx, from, to, color, size, tool) {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.shadowBlur = 0;

  if (tool === "eraser") {
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = Math.max(14, size * 1.9);
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (tool === "pencil") {
    // Sketchy, dry, grainy graphite / colored-pencil look
    const dist = Math.hypot(to.x - from.x, to.y - from.y);
    const steps = Math.max(1, Math.ceil(dist / 2.2));
    const pencilWidth = Math.max(1.8, size * 0.28);

    // Thin dry core line
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.58;
    ctx.lineWidth = pencilWidth;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();

    // Paper tooth grain stipples scattered along the path
    ctx.fillStyle = color;
    const spread = Math.max(2.5, pencilWidth * 1.35);
    const dotSize = Math.max(1.1, pencilWidth * 0.36);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const bx = from.x + (to.x - from.x) * t;
      const by = from.y + (to.y - from.y) * t;
      for (let g = 0; g < 3; g++) {
        const jx = (Math.random() - 0.5) * spread * 1.8;
        const jy = (Math.random() - 0.5) * spread * 1.8;
        ctx.globalAlpha = 0.16 + Math.random() * 0.34;
        ctx.fillRect(bx + jx, by + jy, dotSize, dotSize);
      }
    }
    ctx.restore();
    return;
  }

  if (tool === "brush") {
    // Rich, wide, soft watercolor / paintbrush with wet outer wash + bristle streaks
    const dist = Math.hypot(to.x - from.x, to.y - from.y);
    const width = size * 1.75;
    const steps = Math.max(1, Math.ceil(dist / 3));

    // Soft wide watercolor wash layer
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = width * 1.24;
    ctx.shadowColor = color;
    ctx.shadowBlur = Math.max(6, width * 0.32);
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();

    // Layered soft bristle dabs
    ctx.shadowBlur = 0;
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    const perpX = -Math.sin(angle);
    const perpY = Math.cos(angle);
    const bristleCount = 5;

    for (let b = 0; b < bristleCount; b++) {
      const offset = ((b / (bristleCount - 1)) - 0.5) * width * 0.72;
      ctx.globalAlpha = b === 2 ? 0.42 : 0.24;
      ctx.lineWidth = Math.max(4, width * 0.34);
      ctx.beginPath();
      ctx.moveTo(from.x + perpX * offset, from.y + perpY * offset);
      ctx.lineTo(to.x + perpX * offset, to.y + perpY * offset);
      ctx.stroke();
    }

    // Soft wet brush body
    ctx.globalAlpha = 0.32;
    ctx.lineWidth = width * 0.88;
    for (let i = 0; i <= steps; i += 2) {
      const t = i / steps;
      const bx = from.x + (to.x - from.x) * t;
      const by = from.y + (to.y - from.y) * t;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(bx, by, width * 0.38, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  // Pen: crisp, silky-smooth, 100% opaque solid ink marker
  ctx.globalAlpha = 1;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(3.5, size * 0.58);
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.stroke();
  ctx.restore();
}

/**
 * Reusable high-DPI pointer drawing canvas hook with orientation-safe resizing,
 * unmistakably distinct Pencil / Pen / Brush / Eraser rendering,
 * Mirror Drawing (off / 2x / 4x), Stamps (dot, star, heart, flower),
 * gesture-based Undo, PNG export, and auto-save callbacks.
 */
export function useDrawingCanvas({
  initialDataUrl = null,
  color,
  brushSize,
  tool = "pen",
  stamp = null,
  mirrorMode = 1,
  onStrokeEnd
}) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const activePointerIdRef = useRef(null);
  const lastPointRef = useRef(null);
  const lastStampPointRef = useRef(null);
  const hasDrawingRef = useRef(false);
  const dprRef = useRef(1);
  const undoStackRef = useRef([]);

  const [hasDrawing, setHasDrawing] = useState(Boolean(initialDataUrl));
  const [canUndo, setCanUndo] = useState(false);

  const styleRef = useRef({ color, brushSize, tool, stamp, mirrorMode });
  useEffect(() => {
    styleRef.current = { color, brushSize, tool, stamp, mirrorMode };
  }, [color, brushSize, tool, stamp, mirrorMode]);

  const onStrokeEndRef = useRef(onStrokeEnd);
  useEffect(() => {
    onStrokeEndRef.current = onStrokeEnd;
  }, [onStrokeEnd]);

  const initialUrlRef = useRef(initialDataUrl);

  const pushUndoSnapshot = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || canvas.width < 1 || canvas.height < 1) return;
    try {
      const snap = canvas.toDataURL("image/png");
      const next = [...undoStackRef.current, snap];
      if (next.length > MAX_UNDO_STEPS) next.shift();
      undoStackRef.current = next;
      setCanUndo(next.length > 0);
    } catch (_) {}
  }, []);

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
      return { x: clientX - rect.left, y: clientY - rect.top, w: rect.width, h: rect.height };
    };

    const stampAt = (ctx, pt) => {
      const { color: c, brushSize: size, stamp: activeStamp, mirrorMode: mm } = styleRef.current;
      const points = getMirroredPoints(pt, pt.w, pt.h, mm);
      ctx.setTransform(dprRef.current, 0, 0, dprRef.current, 0, 0);
      points.forEach((p) => drawStampShape(ctx, activeStamp, p.x, p.y, Math.max(12, size * 1.1), c));
    };

    const handlePointerDown = (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();

      pushUndoSnapshot();

      isDrawingRef.current = true;
      activePointerIdRef.current = e.pointerId;

      const pt = getPoint(e.clientX, e.clientY);
      lastPointRef.current = pt;
      lastStampPointRef.current = pt;

      const ctx = canvas.getContext("2d");
      const { color: c, brushSize: size, tool: activeTool, stamp: activeStamp, mirrorMode: mm } =
        styleRef.current;

      if (activeStamp) {
        stampAt(ctx, pt);
      } else {
        const points = getMirroredPoints(pt, pt.w, pt.h, mm);
        ctx.save();
        ctx.setTransform(dprRef.current, 0, 0, dprRef.current, 0, 0);
        points.forEach((p) => drawStrokeSegment(ctx, p, p, c, size, activeTool));
        ctx.restore();
      }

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
      const { color: c, brushSize: size, tool: activeTool, stamp: activeStamp, mirrorMode: mm } =
        styleRef.current;

      if (activeStamp) {
        const lastS = lastStampPointRef.current || pt;
        const minSpacing = Math.max(28, size * 2.1);
        if (Math.hypot(pt.x - lastS.x, pt.y - lastS.y) >= minSpacing) {
          stampAt(ctx, pt);
          lastStampPointRef.current = pt;
        }
      } else {
        const fromPts = getMirroredPoints(last, pt.w, pt.h, mm);
        const toPts = getMirroredPoints(pt, pt.w, pt.h, mm);
        ctx.save();
        ctx.setTransform(dprRef.current, 0, 0, dprRef.current, 0, 0);
        for (let i = 0; i < fromPts.length; i++) {
          drawStrokeSegment(ctx, fromPts[i], toPts[i], c, size, activeTool);
        }
        ctx.restore();
      }

      lastPointRef.current = pt;
    };

    const finishStroke = () => {
      if (!isDrawingRef.current) return;
      isDrawingRef.current = false;
      activePointerIdRef.current = null;
      lastPointRef.current = null;
      lastStampPointRef.current = null;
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
  }, [pushUndoSnapshot, resizeCanvas]);

  const undoLastStroke = useCallback(() => {
    const stack = undoStackRef.current;
    if (!stack.length) return false;
    const previous = stack.pop();
    setCanUndo(stack.length > 0);
    const canvas = canvasRef.current;
    if (!canvas) return false;
    fillWhite(canvas, canvas.getContext("2d"));
    if (previous) {
      drawDataUrlContained(previous);
      if (onStrokeEndRef.current) onStrokeEndRef.current(previous);
    } else {
      hasDrawingRef.current = false;
      setHasDrawing(false);
    }
    return true;
  }, [drawDataUrlContained, fillWhite]);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      if (hasDrawingRef.current) pushUndoSnapshot();
      fillWhite(canvas, canvas.getContext("2d"));
    }
    hasDrawingRef.current = false;
    setHasDrawing(false);
  }, [fillWhite, pushUndoSnapshot]);

  const loadDataUrl = useCallback(
    (dataUrl) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      undoStackRef.current = [];
      setCanUndo(false);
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

  /**
   * Export the drawing with white background removed and cropped tightly to its artwork
   * so it can come to life as a cute floating doodle friend (Scribumi-style).
   */
  const exportDoodleCutout = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !hasDrawingRef.current) return null;
    try {
      const w = canvas.width;
      const h = canvas.height;
      const ctx = canvas.getContext("2d");
      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;

      let minX = w;
      let minY = h;
      let maxX = 0;
      let maxY = 0;
      let found = false;

      // Turn near-white pixels transparent and locate artwork bounding box
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const idx = (y * w + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          if (r > 246 && g > 246 && b > 246) {
            data[idx + 3] = 0;
          } else {
            found = true;
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      if (!found) return null;

      const pad = 16;
      const sx = Math.max(0, minX - pad);
      const sy = Math.max(0, minY - pad);
      const sw = Math.min(w - sx, maxX - minX + pad * 2);
      const sh = Math.min(h - sy, maxY - minY + pad * 2);

      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      off.getContext("2d").putImageData(imageData, 0, 0);

      const crop = document.createElement("canvas");
      crop.width = Math.max(1, sw);
      crop.height = Math.max(1, sh);
      crop.getContext("2d").drawImage(off, sx, sy, sw, sh, 0, 0, sw, sh);

      return crop.toDataURL("image/png");
    } catch (_) {
      return null;
    }
  }, []);

  return {
    canvasRef,
    hasDrawing,
    canUndo,
    undoLastStroke,
    clearCanvas,
    loadDataUrl,
    exportDataUrl,
    exportDoodleCutout,
    canvasProps: {}
  };
}
