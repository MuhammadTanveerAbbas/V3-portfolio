import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { GooeyNavbar } from "./gooey-navbar";

const NAV_ITEMS = [
  { label: "Home", link: "/" },
  { label: "Work", link: "/#work" },
  { label: "Services", link: "/#services" },
  { label: "Stack", link: "/#stack" },
  { label: "Contact", link: "/#contact" },
];

const COMPACT_QUERY = "(max-width: 480px)";

function useCompactNavbar() {
  const [compact, setCompact] = useState(
    () => window.matchMedia(COMPACT_QUERY).matches,
  );

  useEffect(() => {
    const query = window.matchMedia(COMPACT_QUERY);
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return compact;
}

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
  const [scrolled, setScrolled] = useState(false);
  const compact = useCompactNavbar();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-24 transition-opacity duration-300 ease-out motion-reduce:transition-none ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: "color-mix(in srgb, var(--page) 50%, transparent)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          maskImage: "linear-gradient(to bottom, black 35%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black 35%, transparent)",
        }}
      />
      <div className="relative flex justify-center px-3 pt-3 sm:pt-4">
        <div className="pointer-events-auto">
          <GooeyNavbar
            items={NAV_ITEMS}
            activeIndex={activeIndex}
            onSelect={handleSelect}
            pillColor="var(--primary)"
            textColor="color-mix(in srgb, var(--primary-fg) 72%, transparent)"
            hoverTextColor="var(--primary-fg)"
            fontSize={compact ? 10 : 11}
            paddingX={compact ? 6 : 9}
            paddingY={8}
            cornerRadius={999}
            gap={2}
            neighborPush={compact ? 8 : 10}
          />
        </div>
      </div>
    </div>
  );
}
