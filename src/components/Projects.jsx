import { useEffect, useRef, useState } from "react";
import { FiGlobe, FiX } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import { getConfigData } from "../data/configReader";
import Reveal from "./Reveal";
import Dither from "./Dither";

function tint(hex, factor) {
  let value = String(hex ?? "").replace("#", "");
  if (value.length === 3) value = value.split("").map((part) => part + part).join("");
  if (!/^[0-9a-f]{6}$/i.test(value)) return "#0a0a0a";
  const channel = (offset) => {
    const part = parseInt(value.slice(offset, offset + 2), 16);
    return Math.round(part * factor)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${channel(0)}${channel(2)}${channel(4)}`;
}

function cardPalette(colors) {
  const [primary, secondary, tertiary] = colors;
  const palette = ["#0a0a0a", tint(primary, 0.06), tint(primary, 0.15)];
  if (secondary) palette.push(tint(secondary, 0.3));
  if (tertiary) palette.push(tint(tertiary, 0.34));
  return palette;
}

function ArrowButton({ direction, disabled, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="grid size-7 place-items-center rounded-full bg-surface text-fg transition-[background-color,opacity] duration-200 hover:bg-surface-hover disabled:pointer-events-none disabled:opacity-35"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        className="size-3"
      >
        <path
          d={direction === "prev" ? "M9.5 3.5 5 8l4.5 4.5" : "M6.5 3.5 11 8l-4.5 4.5"}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export default function Projects() {
  const configData = getConfigData();
  const projects = configData.projects;
  const trackRef = useRef(null);
  const panelRef = useRef(null);
  const triggerRefs = useRef([]);
  const [openIndex, setOpenIndex] = useState(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  function updateEdges() {
    const track = trackRef.current;
    if (!track) return;
    const startPadding = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    setAtStart(track.scrollLeft <= startPadding + 1);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 1);
  }

  useEffect(() => {
    updateEdges();
    const frame = window.requestAnimationFrame(updateEdges);
    window.addEventListener("resize", updateEdges);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", updateEdges);
    };
  }, [projects.length]);

  useEffect(() => {
    if (openIndex === null) return;
    panelRef.current?.focus();
  }, [openIndex]);

  useEffect(() => {
    if (openIndex === null) return undefined;

    function handleKeyDown(event) {
      if (event.key !== "Escape") return;
      closeCard(openIndex);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openIndex]);

  function closeCard(index) {
    setOpenIndex(null);
    window.requestAnimationFrame(() => {
      triggerRefs.current[index]?.focus();
    });
  }

  function move(direction) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("[data-project-card]");
    const cardWidth = card ? card.getBoundingClientRect().width : 300;
    const reduceMotion = window
      .matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    track.scrollBy({
      left: direction === "next" ? cardWidth + 12 : -(cardWidth + 12),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <section
      id="work"
      aria-labelledby="work-label"
      className="relative scroll-mt-20 pb-14 pt-9 min-[810px]:pb-16 min-[810px]:pt-12"
    >
      <div className="flex flex-col gap-[14px]">
        <Reveal className="shell flex min-h-[18px] items-center justify-between gap-4 min-[810px]:min-h-7">
          <h2 id="work-label" className="section-label">
            Selected work
          </h2>
          <div className="hidden items-center gap-1.5 min-[810px]:flex">
            <ArrowButton
              direction="prev"
              label="Previous work"
              disabled={atStart}
              onClick={() => move("prev")}
            />
            <ArrowButton
              direction="next"
              label="Next work"
              disabled={atEnd}
              onClick={() => move("next")}
            />
          </div>
        </Reveal>

        <Reveal delay={110} className="w-full">
          <div
            ref={trackRef}
            tabIndex={0}
            role="region"
            aria-label="Selected projects"
            onScroll={updateEdges}
            className="work-strip hide-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 outline-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ring)]"
          >
            {projects.map((project, index) => {
              const name = project["project-name"];
              const isOpen = openIndex === index;

              return (
                <article
                  key={name}
                  data-project-card
                  className="h-[225px] w-[300px] shrink-0 snap-start min-[810px]:h-[390px] min-[810px]:w-[520px]"
                >
                  <div className="relative size-full rounded-2xl bg-[#0a0a0a]">
                    <button
                      type="button"
                      ref={(node) => {
                        triggerRefs.current[index] = node;
                      }}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={isOpen ? `project-links-${index}` : undefined}
                      aria-label={`Open links for ${name}`}
                      tabIndex={isOpen ? -1 : undefined}
                      className="group absolute inset-0 overflow-hidden rounded-2xl outline-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
                    >
                      <Dither
                        className="absolute inset-0"
                        palette={cardPalette(project["project-colors"])}
                        backgroundColor="#0a0a0a"
                        pixelSize={3}
                        waveSpeed={0.035}
                        waveFrequency={2.2}
                        waveAmplitude={0.22}
                        scale={1.1}
                        ditherMode="bayer"
                        mouseRadius={0.3}
                        mouseStrength={0.65}
                        mouseEffect="erase"
                        trail={0.4}
                        clickRipple
                        intro
                      />
                      <span
                        className={`pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 transition-opacity duration-200 min-[810px]:gap-4 ${
                          isOpen ? "opacity-0" : "opacity-100"
                        }`}
                      >
                        <img
                          src={project["project-icon-url"]}
                          alt=""
                          aria-hidden="true"
                          width="288"
                          height="288"
                          loading={index === 0 ? "eager" : "lazy"}
                          fetchpriority={index === 0 ? "high" : undefined}
                          decoding="async"
                          className="size-16 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] min-[810px]:size-28"
                        />
                        <span className="text-[13px] font-medium leading-none tracking-[-0.01em] text-white/85 min-[810px]:text-[14px]">
                          {name}
                        </span>
                      </span>
                    </button>

                    {isOpen ? (
                      <div
                        id={`project-links-${index}`}
                        ref={panelRef}
                        role="group"
                        aria-label={`Links for ${name}`}
                        tabIndex={-1}
                        className="project-links-panel absolute inset-0 z-30 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a]/90 outline-none"
                      >
                        <button
                          type="button"
                          onClick={() => closeCard(index)}
                          aria-label={`Close links for ${name}`}
                          className="absolute right-2 top-2 z-10 grid size-8 place-items-center rounded-full text-white/60 outline-none transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[810px]:right-3 min-[810px]:top-3"
                        >
                          <FiX aria-hidden="true" size={15} />
                        </button>

                        <div className="flex size-full flex-col items-center justify-center px-6">
                          <div className="flex flex-col items-center">
                            <div className="flex items-center gap-2">
                              <img
                                src={project["project-icon-url"]}
                                alt=""
                                aria-hidden="true"
                                width="288"
                                height="288"
                                loading="lazy"
                                decoding="async"
                                className="size-5 rounded-[5px] min-[810px]:size-6"
                              />
                              <span className="text-[13px] font-medium leading-none text-white/85 min-[810px]:text-[14px]">
                                {name}
                              </span>
                            </div>
                            <p className="mt-2 max-w-[220px] text-balance text-center text-[11px] leading-[1.5] text-white/50 min-[810px]:mt-2.5 min-[810px]:max-w-[260px] min-[810px]:text-[12px]">
                              {project["project-tagline"]}
                            </p>
                          </div>
                          <div className="mt-5 flex w-full items-center justify-center gap-2 min-[810px]:mt-6 min-[810px]:gap-2.5">
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Live site for ${name}`}
                              className="group/live relative inline-flex h-10 min-w-[84px] items-center justify-center gap-1.5 rounded-lg bg-white px-3.5 text-[13px] font-medium leading-none text-[#0a0a0a] outline-none transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-0 min-[810px]:h-11 min-[810px]:min-w-[92px] min-[810px]:text-[14px]"
                            >
                              <span
                                aria-hidden="true"
                                className="absolute inset-0 rounded-lg bg-black/10 opacity-0 transition-opacity duration-200 group-hover/live:opacity-100 group-focus-visible/live:opacity-100"
                              />
                              <FiGlobe
                                aria-hidden="true"
                                size={14}
                                className="relative z-10 transition-transform duration-200 group-hover/live:rotate-12"
                              />
                              <span className="relative z-10">Live</span>
                            </a>
                            <a
                              href={project.repo}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Source code for ${name}`}
                              className="inline-flex h-10 min-w-[84px] items-center justify-center gap-1.5 rounded-lg border border-white/30 px-3.5 text-[13px] font-medium leading-none text-white outline-none transition-[color,background-color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#0a0a0a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-0 min-[810px]:h-11 min-[810px]:min-w-[92px] min-[810px]:text-[14px]"
                            >
                              <SiGithub aria-hidden="true" size={14} />
                              <span>Code</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
