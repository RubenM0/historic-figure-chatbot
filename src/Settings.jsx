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
  const [theme, setTheme] = useState(() => {
    try {
      const stored = localStorage.getItem("theme")
      if (stored === "day" || stored === "dusk" || stored === "night") return stored
      return "day"
    } catch {
      return "day"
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
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem("text-size", String(textSize))
      localStorage.setItem("high-contrast", String(highContrast))
      localStorage.setItem("theme", theme)
      localStorage.removeItem("night-mode")
    } catch {
      return
    }
  }, [textSize, highContrast, theme])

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
          <fieldset className="settings-theme-picker">
            <legend>Scene theme</legend>
            <div className="settings-theme-options">
              {["day", "dusk", "night"].map((option) => (
                <label key={option}>
                  <input
                    type="radio"
                    name="scene-theme"
                    value={option}
                    aria-label={`${option[0].toUpperCase() + option.slice(1)} theme`}
                    checked={theme === option}
                    onChange={() => setTheme(option)}
                  />
                  <span>{option[0].toUpperCase() + option.slice(1)}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </aside>
      )}
    </div>
  );
}
