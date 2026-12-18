import { useEffect } from "react";
import { playClickSound, preloadSounds } from "../lib/sounds";

function isExcluded(target) {
  return Boolean(target.closest?.("[data-sound-toggle], [data-theme-toggle]"));
}

export default function ClickSound() {
  useEffect(() => {
    preloadSounds();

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
  }, []);

  return null;
}
