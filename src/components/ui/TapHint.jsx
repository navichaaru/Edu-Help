import React from "react";
import { SpeakerIcon } from "./Icons.jsx";

export default function TapHint({ label = "Tap to hear" }) {
  return (
    <span className="tap-hint" aria-hidden="true">
      <SpeakerIcon />
      {label}
    </span>
  );
}
