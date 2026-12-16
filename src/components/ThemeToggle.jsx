import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa6";
import { playSwitchSound } from "../lib/sounds";

const THEME_STORAGE_KEY = "portfolio-theme";
const THEME_COLOR_LIGHT = "#fafafa";
const THEME_COLOR_DARK = "#0f0f0f";

function applyTheme(isDark) {
  document.documentElement.classList.toggle("dark", isDark);
  document.documentElement.style.colorScheme = isDark ? "dark" : "light";

  document.querySelectorAll("meta[name='theme-color']").forEach((meta) => {
    meta.content = isDark ? THEME_COLOR_DARK : THEME_COLOR_LIGHT;
  });
}

function getSavedTheme() {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
}

function setSavedTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    return;
  }
}

function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = getSavedTheme();
    const prefersDark = window
      .matchMedia("(prefers-color-scheme: dark)")
      .matches;
    const shouldUseDark =
      savedTheme === "dark" || (savedTheme !== "light" && prefersDark);

    applyTheme(shouldUseDark);
    setIsDark(shouldUseDark);
    setMounted(true);
  }, []);

  function toggleTheme() {
    const nextTheme = !document.documentElement.classList.contains("dark");
    const prefersReducedMotion = window
      .matchMedia("(prefers-reduced-motion: reduce)")
      .matches;

    if (document.startViewTransition && !prefersReducedMotion) {
      document.startViewTransition(() => {
        applyTheme(nextTheme);
      });
    } else {
      applyTheme(nextTheme);
    }

    setSavedTheme(nextTheme ? "dark" : "light");
    setIsDark(nextTheme);
    playSwitchSound();
  }

  return (
    <button
      type="button"
      data-theme-toggle
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      className="relative grid h-8 w-[52px] grid-cols-2 items-center rounded-full bg-surface p-1 text-muted"
    >
      <span
        aria-hidden="true"
        className={`absolute left-1 top-1 size-6 rounded-full bg-page shadow-[0_1px_2px_rgba(0,0,0,0.08)] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mounted && isDark ? "translate-x-5" : "translate-x-0"
        }`}
      />
      <span className="relative z-10 grid place-items-center">
        <FaSun aria-hidden="true" size={10} className={isDark ? "opacity-50" : "text-fg"} />
      </span>
      <span className="relative z-10 grid place-items-center">
        <FaMoon aria-hidden="true" size={10} className={isDark ? "text-fg" : "opacity-50"} />
      </span>
    </button>
  );
}

export default ThemeToggle;
