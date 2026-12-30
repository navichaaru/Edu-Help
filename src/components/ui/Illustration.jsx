import React from "react";
import { getIcon, getShape } from "../../utils/illustrations.js";

export function SvgIcon({ name, className }) {
  return (
    <span
      className={className}
      style={{ display: "contents" }}
      dangerouslySetInnerHTML={{ __html: getIcon(name) }}
    />
  );
}

/**
 * Renders an instantly recognizable picture (vivid high-res emoji artwork)
 * with graceful fallback to bundled inline SVG icons.
 */
export function PictureArt({ picture, icon, size = "lg", className = "" }) {
  if (picture) {
    return (
      <span
        className={`picture-art picture-art-${size} ${className}`.trim()}
        role="img"
        aria-hidden="true"
      >
        {picture}
      </span>
    );
  }
  return <SvgIcon name={icon} className={className} />;
}

export function ShapeGraphic({ shapeId, color, outlineOnly = false, className }) {
  return (
    <span
      className={className}
      style={{ display: "contents" }}
      dangerouslySetInnerHTML={{ __html: getShape(shapeId, color, outlineOnly) }}
    />
  );
}
