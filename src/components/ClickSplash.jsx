import { useEffect, useState } from "react";

const DASH_COUNT = 8;
const SPLASH_LIFETIME = 550;

export default function ClickSplash() {
  const [splashes, setSplashes] = useState([]);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sizeQuery = window.matchMedia("(max-width: 809.98px)");
    const hoverQuery = window.matchMedia("(hover: none)");

    let removeListener = null;

    function sync() {
      removeListener?.();
      removeListener = null;

      if (motionQuery.matches || sizeQuery.matches || hoverQuery.matches) {
        setSplashes([]);
        return;
      }

      let nextId = 0;

      function handlePointerDown(event) {
        const id = nextId++;
        setSplashes((previous) => [...previous, { id, x: event.clientX, y: event.clientY }]);
        window.setTimeout(() => {
          setSplashes((previous) => previous.filter((splash) => splash.id !== id));
        }, SPLASH_LIFETIME + 150);
      }

      document.addEventListener("pointerdown", handlePointerDown);
      removeListener = () => document.removeEventListener("pointerdown", handlePointerDown);
    }

    sync();
    motionQuery.addEventListener("change", sync);
    sizeQuery.addEventListener("change", sync);
    hoverQuery.addEventListener("change", sync);
    return () => {
      motionQuery.removeEventListener("change", sync);
      sizeQuery.removeEventListener("change", sync);
      hoverQuery.removeEventListener("change", sync);
      removeListener?.();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70]">
      {splashes.map((splash) => (
        <span
          key={splash.id}
          className="splash"
          style={{ left: splash.x, top: splash.y }}
        >
          {Array.from({ length: DASH_COUNT }, (_, index) => (
            <span
              key={index}
              style={{
                "--angle": `${22.5 + (360 / DASH_COUNT) * index}deg`,
                animationDelay: `${index * 10}ms`,
              }}
            />
          ))}
        </span>
      ))}
    </div>
  );
}
