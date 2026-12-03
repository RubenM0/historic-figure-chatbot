import { useEffect, useRef, useState } from "react";
import "./Settings.css";

export default function Settings() {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null)
  const [textSize, setTextSize] = useState(() => {
    try {
      const stored = Number(localStorage.getItem("text-size"))
      return stored >= 14 && stored <= 24 ? stored : 16
    } catch {
      return 16
    }
  })
  const [highContrast, setHighContrast] = useState(() => {
    try {
      return localStorage.getItem("high-contrast") === "true"
    } catch {
      return false
    }
  })
  const [nightMode, setNightMode] = useState(() => {
    try {
      return localStorage.getItem("night-mode") === "true"
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (!isOpen) return undefined

    function closeOnEscape(event) {
      if (event.key === "Escape") setIsOpen(false)
    }

    function closeOnOutsideClick(event) {
      if (!wrapperRef.current?.contains(event.target)) setIsOpen(false)
    }

    window.addEventListener("keydown", closeOnEscape)
    document.addEventListener("pointerdown", closeOnOutsideClick)
    return () => {
      window.removeEventListener("keydown", closeOnEscape)
      document.removeEventListener("pointerdown", closeOnOutsideClick)
    }
  }, [isOpen])

  useEffect(() => {
    document.documentElement.style.setProperty("--chat-text-size", `${textSize}px`)
    document.documentElement.dataset.contrast = highContrast ? "high" : "normal"
    document.documentElement.dataset.theme = nightMode ? "night" : "day"
    try {
      localStorage.setItem("text-size", String(textSize))
      localStorage.setItem("high-contrast", String(highContrast))
      localStorage.setItem("night-mode", String(nightMode))
    } catch {
      return
    }
  }, [textSize, highContrast, nightMode])

  return (
    <div className="settings-wrapper" ref={wrapperRef}>
      <button
        className="settings-button"
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="settings-side-menu"
      >
        Settings
      </button>

      {isOpen && (
        <aside className="settings-side-menu" id="settings-side-menu" aria-label="Settings">
          <div className="settings-side-heading">
            <h2>Settings</h2>
          </div>
          <div className="settings-option">
            <label htmlFor="text-size">
              Text size
              <output htmlFor="text-size">{textSize}px</output>
            </label>
            <input
              id="text-size"
              type="range"
              min="14"
              max="24"
              step="1"
              value={textSize}
              aria-valuetext={`${textSize} pixels`}
              onChange={(event) => setTextSize(Number(event.target.value))}
            />
          </div>
          <label className="settings-toggle">
            <span>High contrast</span>
            <input
              type="checkbox"
              checked={highContrast}
              onChange={(event) => setHighContrast(event.target.checked)}
            />
          </label>
          <label className="settings-toggle settings-theme-toggle">
            <span>Day</span>
            <input
              type="checkbox"
              role="switch"
              aria-label="Night mode"
              checked={nightMode}
              onChange={(event) => setNightMode(event.target.checked)}
            />
            <span>Night</span>
          </label>
        </aside>
      )}
    </div>
  );
}
