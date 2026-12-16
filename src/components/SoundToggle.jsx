import { useEffect, useState } from "react";
import { FiVolume2, FiVolumeX } from "react-icons/fi";
import {
  getSoundEnabled,
  playClickSound,
  playSwitchSound,
  preloadSounds,
  setSoundEnabled,
} from "../lib/sounds";

function isExcluded(target) {
  return Boolean(target.closest("[data-sound-toggle], [data-theme-toggle]"));
}

export default function SoundToggle() {
  const [enabled, setEnabled] = useState(getSoundEnabled);

  useEffect(() => {
    preloadSounds();
  }, []);

  useEffect(() => {
    if (!enabled) return;

    function handlePointerDown(event) {
      if (event.button !== 0 || isExcluded(event.target)) return;
      playClickSound();
    }

    function handleClick(event) {
      // Keyboard activation only, pointer clicks already played on pointerdown.
      if (event.detail !== 0 || isExcluded(event.target)) return;
      playClickSound();
    }

    document.addEventListener("pointerdown", handlePointerDown, true);
    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("click", handleClick, true);
    };
  }, [enabled]);

  function handleToggle() {
    const next = !enabled;
    setEnabled(next);
    setSoundEnabled(next);
    if (next) playSwitchSound();
  }

  return (
    <button
      type="button"
      data-sound-toggle
      onClick={handleToggle}
      aria-label={enabled ? "Turn interface sound off" : "Turn interface sound on"}
      aria-pressed={enabled}
      className="grid size-8 place-items-center rounded-full text-muted transition-colors duration-150 hover:bg-hover hover:text-fg"
    >
      {enabled ? (
        <FiVolume2 aria-hidden="true" size={14} />
      ) : (
        <FiVolumeX aria-hidden="true" size={14} />
      )}
    </button>
  );
}
