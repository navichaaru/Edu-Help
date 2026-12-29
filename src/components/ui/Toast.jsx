import React from "react";

export default function Toast({ text, visible }) {
  return (
    <div
      id="speech-toast"
      className={`speech-toast${visible ? " visible" : ""}`}
      role="status"
      aria-live="polite"
    >
      {text}
    </div>
  );
}
