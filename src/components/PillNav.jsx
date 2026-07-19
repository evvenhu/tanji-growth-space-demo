import { useEffect, useId, useRef, useState } from "react";
import "./PillNav.css";

function PillNav({
  items,
  activeId,
  onSelect,
  logo,
  logoLabel = "切换视角",
  className = "",
  baseColor = "rgba(255, 255, 255, 0.76)",
  pillColor = "rgba(248, 245, 242, 0.88)",
  accentColor = "#187d70",
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const shellRef = useRef(null);
  const menuId = useId();

  useEffect(() => {
    if (!mobileOpen) return undefined;

    function handlePointerDown(event) {
      if (!shellRef.current?.contains(event.target)) setMobileOpen(false);
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") setMobileOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  function choose(id) {
    onSelect(id);
    setMobileOpen(false);
  }

  const style = {
    "--pill-nav-base": baseColor,
    "--pill-nav-fill": pillColor,
    "--pill-nav-accent": accentColor,
  };

  return (
    <div ref={shellRef} className={`rb-pill-nav-shell ${className}`} style={style}>
      <nav className="rb-pill-nav" aria-label="演示角色切换">
        <span className="rb-pill-logo" title={logoLabel} aria-label={logoLabel}>
          {logo}
        </span>

        <div className="rb-pill-items" role="list">
          {items.map((item) => {
            const active = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`rb-pill-item${active ? " is-active" : ""}`}
                aria-pressed={active}
                onClick={() => choose(item.id)}
              >
                <span className="rb-pill-hover" aria-hidden="true" />
                <span className="rb-pill-label-stack">
                  <span className="rb-pill-label">{item.label}</span>
                  <span className="rb-pill-label-hover" aria-hidden="true">{item.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className={`rb-pill-mobile-button${mobileOpen ? " is-open" : ""}`}
          aria-label={mobileOpen ? "关闭角色菜单" : "打开角色菜单"}
          aria-expanded={mobileOpen}
          aria-controls={menuId}
          onClick={() => setMobileOpen((current) => !current)}
        >
          <span />
          <span />
        </button>
      </nav>

      <div id={menuId} className={`rb-pill-mobile-popover${mobileOpen ? " is-open" : ""}`}>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={activeId === item.id ? "is-active" : ""}
            aria-pressed={activeId === item.id}
            onClick={() => choose(item.id)}
          >
            <span>{item.label}</span>
            <i aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default PillNav;
