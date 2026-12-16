import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { GooeyNavbar } from "./gooey-navbar";

const NAV_ITEMS = [
  { label: "Home", link: "/" },
  { label: "Work", link: "/#work" },
  { label: "Services", link: "/#services" },
  { label: "Stack", link: "/#stack" },
  { label: "Contact", link: "/#contact" },
];

function getActiveIndex(pathname, hash) {
  if (pathname === "/" && hash === "#work") return 1;
  if (pathname === "/" && hash === "#services") return 2;
  if (pathname === "/" && hash === "#stack") return 3;
  if (pathname === "/" && hash === "#contact") return 4;
  return 0;
}

function scrollToHash(hash) {
  const id = hash.replace("#", "");
  if (!id) return;
  const reduceMotion = window
    .matchMedia("(prefers-reduced-motion: reduce)")
    .matches;
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }
}

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const activeIndex = getActiveIndex(location.pathname, location.hash);

  useEffect(() => {
    if (!location.hash) return;
    const timer = window.setTimeout(() => scrollToHash(location.hash), 80);
    return () => window.clearTimeout(timer);
  }, [location.key, location.hash, location.pathname]);

  function handleSelect(_index, item) {
    const current = location.pathname + location.hash;
    if (item.link === current) {
      if (location.hash) {
        scrollToHash(location.hash);
      } else {
        const reduceMotion = window
          .matchMedia("(prefers-reduced-motion: reduce)")
          .matches;
        window.scrollTo({
          top: 0,
          behavior: reduceMotion ? "auto" : "smooth",
        });
      }
      return;
    }
    navigate(item.link);
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4">
      <div className="pointer-events-auto">
        <GooeyNavbar
          items={NAV_ITEMS}
          activeIndex={activeIndex}
          onSelect={handleSelect}
          pillColor="var(--primary)"
          textColor="color-mix(in srgb, var(--primary-fg) 72%, transparent)"
          hoverTextColor="var(--primary-fg)"
          fontSize={12}
          paddingX={10}
          paddingY={8}
          cornerRadius={999}
          gap={2}
          neighborPush={12}
        />
      </div>
    </div>
  );
}
