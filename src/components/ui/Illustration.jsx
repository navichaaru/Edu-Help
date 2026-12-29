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

export function ShapeGraphic({ shapeId, color, outlineOnly = false, className }) {
  return (
    <span
      className={className}
      style={{ display: "contents" }}
      dangerouslySetInnerHTML={{ __html: getShape(shapeId, color, outlineOnly) }}
    />
  );
}
