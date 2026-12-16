import { useEffect, useState } from "react";

const DASH_COUNT = 8;
const SPLASH_LIFETIME = 550;

export default function ClickSplash() {
  const [splashes, setSplashes] = useState([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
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
    return () => document.removeEventListener("pointerdown", handlePointerDown);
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
