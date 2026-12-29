import React from "react";

/**
 * Reusable accessible confirmation dialog.
 */
export default function ConfirmModal({
  id = "clear-modal",
  open,
  title,
  message,
  cancelLabel = "Cancel",
  confirmLabel = "Confirm",
  onCancel,
  onConfirm
}) {
  if (!open) return null;

  return (
    <div
      id={id}
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${id}-title`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="modal-card">
        <h2 id={`${id}-title`} className="modal-title">{title}</h2>
        <p className="modal-text">{message}</p>
        <div className="modal-actions">
          <button
            id="modal-cancel"
            className="modal-btn modal-btn-cancel"
            type="button"
            onClick={onCancel}
          >
            {cancelLabel}
          </button>
          <button
            id="modal-confirm"
            className="modal-btn modal-btn-confirm"
            type="button"
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
