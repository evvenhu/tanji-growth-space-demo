import { Children, useRef } from "react";
import "./ChromaGrid.css";

function ChromaGrid({
  children,
  className = "",
  radius = 280,
  tones = ["#187d70", "#4a78a6", "#cf6d57", "#bd8132", "#4b8662"],
  ariaLabel,
}) {
  const rootRef = useRef(null);

  function handlePointerMove(event) {
    const root = rootRef.current;
    if (!root || event.pointerType === "touch") return;
    const rect = root.getBoundingClientRect();
    root.style.setProperty("--chroma-x", `${event.clientX - rect.left}px`);
    root.style.setProperty("--chroma-y", `${event.clientY - rect.top}px`);
    root.dataset.active = "true";

    const cell = event.target.closest(".rb-chroma-cell");
    if (!cell) return;
    const cellRect = cell.getBoundingClientRect();
    cell.style.setProperty("--cell-x", `${event.clientX - cellRect.left}px`);
    cell.style.setProperty("--cell-y", `${event.clientY - cellRect.top}px`);
  }

  function handlePointerLeave() {
    if (rootRef.current) rootRef.current.dataset.active = "false";
  }

  return (
    <div
      ref={rootRef}
      className={`rb-chroma-grid ${className}`}
      style={{ "--chroma-radius": `${radius}px` }}
      data-active="false"
      aria-label={ariaLabel}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {Children.map(children, (child, index) => (
        <div
          className="rb-chroma-cell"
          style={{ "--chroma-tone": tones[index % tones.length] }}
        >
          {child}
        </div>
      ))}
      <div className="rb-chroma-overlay" aria-hidden="true" />
      <div className="rb-chroma-fade" aria-hidden="true" />
    </div>
  );
}

export default ChromaGrid;
