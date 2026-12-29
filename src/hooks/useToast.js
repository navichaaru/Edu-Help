import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Reusable timed toast hook for gentle spoken/visual feedback.
 */
export function useToast(durationMs = 2200) {
  const [toast, setToast] = useState({ text: "", visible: false });
  const timerRef = useRef(null);

  const hideToast = useCallback(() => {
    clearTimeout(timerRef.current);
    setToast((prev) => (prev.visible ? { ...prev, visible: false } : prev));
  }, []);

  const showToast = useCallback(
    (text) => {
      if (!text) return;
      setToast({ text, visible: true });
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setToast((prev) => ({ ...prev, visible: false }));
      }, durationMs);
    },
    [durationMs]
  );

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return { toast, showToast, hideToast };
}
