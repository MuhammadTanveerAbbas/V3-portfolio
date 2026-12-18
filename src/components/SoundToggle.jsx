import { useState } from "react";
import { FiVolume2, FiVolumeX } from "react-icons/fi";
import {
  getSoundEnabled,
  playSwitchSound,
  setSoundEnabled,
} from "../lib/sounds";

export default function SoundToggle() {
  const [enabled, setEnabled] = useState(getSoundEnabled);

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
