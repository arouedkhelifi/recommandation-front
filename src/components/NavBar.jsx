// src/Navbar.js
import { useState } from "react";
import orangeLogo from "../orange-logo.svg"; // adjust path if needed

export default function Navbar({ darkMode, setDarkMode, mode, setMode }) {
  // mode: "light" | "dark" | "auto"
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setDropdownOpen(false);
    setDarkMode(
      newMode === "dark" ||
        (newMode === "auto" &&
          window.matchMedia("(prefers-color-scheme: dark)").matches)
    );
  };

  // For accessibility, close dropdown on blur
  const handleBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setDropdownOpen(false);
    }
  };

  // Get icon for current mode
  const modeIcon = {
    light: "#ui-light-mode",
    dark: "#ui-dark-mode",
    auto: "#ui-auto-mode",
  }[mode];

  return (
    <header data-bs-theme="dark">
      <nav
        className="navbar navbar-expand-lg"
        aria-label="Global navigation - Mode selector example"
      >
        <div className="container-xxl">
          <div className="navbar-brand me-auto me-lg-4 d-flex align-items-center">
            <a className="stretched-link" href="#">
              <img
                src={orangeLogo}
                width="40"
                height="40"
                alt="Orange Logo"
                loading="lazy"
              />
            </a>
            <span className="ms-2 fw-bold" style={{ fontSize: "1.2rem" }}>
              Code Recommendation Checker
            </span>
          </div>
          {/* <div
            className="d-flex align-items-center position-relative"
            tabIndex={0}
            onBlur={handleBlur}
          >
            <button
              className="nav-link nav-icon dropdown-toggle"
              id="bd-theme"
              aria-expanded={dropdownOpen}
              aria-label="Toggle mode"
              onClick={() => setDropdownOpen((open) => !open)}
              style={{ border: "none", background: "none" }}
            >
              <svg
                className="theme-icon-active"
                aria-hidden="true"
                width={24}
                height={24}
              >
                <use href={modeIcon}></use>
              </svg>
              <span className="d-lg-none ms-2" id="bd-theme-text">
                Toggle mode
              </span>
            </button>
            <ul
              className={`dropdown-menu dropdown-menu-end mb-2${
                dropdownOpen ? " show" : ""
              }`}
              aria-labelledby="bd-theme-text"
              data-bs-popper="static"
              style={{ minWidth: "8rem" }}
            >
              <li>
                <button
                  type="button"
                  className={`dropdown-item d-flex align-items-center${
                    mode === "light" ? " active" : ""
                  }`}
                  aria-pressed={mode === "light"}
                  onClick={() => handleModeChange("light")}
                >
                  <svg
                    className="me-2"
                    aria-hidden="true"
                    width={16}
                    height={16}
                  >
                    <use href="#ui-light-mode"></use>
                  </svg>
                  Light
                  {mode === "light" && (
                    <svg
                      className="ms-auto"
                      aria-hidden="true"
                      width={16}
                      height={16}
                    >
                      <use href="#check2"></use>
                    </svg>
                  )}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={`dropdown-item d-flex align-items-center${
                    mode === "dark" ? " active" : ""
                  }`}
                  aria-pressed={mode === "dark"}
                  onClick={() => handleModeChange("dark")}
                >
                  <svg
                    className="me-2"
                    aria-hidden="true"
                    width={16}
                    height={16}
                  >
                    <use href="#ui-dark-mode"></use>
                  </svg>
                  Dark
                  {mode === "dark" && (
                    <svg
                      className="ms-auto"
                      aria-hidden="true"
                      width={16}
                      height={16}
                    >
                      <use href="#check2"></use>
                    </svg>
                  )}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={`dropdown-item d-flex align-items-center${
                    mode === "auto" ? " active" : ""
                  }`}
                  aria-pressed={mode === "auto"}
                  onClick={() => handleModeChange("auto")}
                >
                  <svg
                    className="me-2"
                    aria-hidden="true"
                    width={16}
                    height={16}
                  >
                    <use href="#ui-auto-mode"></use>
                  </svg>
                  Auto
                  {mode === "auto" && (
                    <svg
                      className="ms-auto"
                      aria-hidden="true"
                      width={16}
                      height={16}
                    >
                      <use href="#check2"></use>
                    </svg>
                  )}
                </button>
              </li>
            </ul>
          </div> */}
        </div>
      </nav>
    </header>
  );
}
