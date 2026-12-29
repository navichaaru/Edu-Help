import React, { useEffect, useRef } from "react";

/**
 * Reusable horizontally scrollable pill selector with automatic active-item centering.
 */
export default function PickerRail({
  id,
  ariaLabel,
  items,
  selectedIndex,
  onSelect,
  centered = false,
  pillClassName = "",
  getKey,
  getAriaLabel,
  getSelectedStyle,
  renderItem
}) {
  const pillRefs = useRef([]);

  useEffect(() => {
    const active = pillRefs.current[selectedIndex];
    if (active && active.scrollIntoView) {
      active.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [selectedIndex]);

  return (
    <div
      id={id}
      className={`picker-rail${centered ? " picker-rail-centered" : ""}`}
      role="tablist"
      aria-label={ariaLabel}
    >
      {items.map((item, idx) => {
        const selected = idx === selectedIndex;
        return (
          <button
            key={getKey ? getKey(item, idx) : idx}
            ref={(el) => (pillRefs.current[idx] = el)}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-label={getAriaLabel ? getAriaLabel(item, idx) : undefined}
            className={`rail-pill${pillClassName ? ` ${pillClassName}` : ""}${selected ? " selected" : ""}`}
            style={selected && getSelectedStyle ? getSelectedStyle(item) : undefined}
            onClick={() => onSelect(idx)}
          >
            {renderItem(item, selected, idx)}
          </button>
        );
      })}
    </div>
  );
}
