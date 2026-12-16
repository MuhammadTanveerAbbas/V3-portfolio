import { FiMail } from "react-icons/fi";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";
import profile from "../assets/Profile.webp";
import { getConfigData } from "../data/configReader";
import SoundToggle from "./SoundToggle";
import ThemeToggle from "./ThemeToggle";

const SOCIAL_ICONS = {
  SiLinkedin: { Icon: SiLinkedin, label: "LinkedIn" },
  SiGithub: { Icon: SiGithub, label: "GitHub" },
  SiX: { Icon: SiX, label: "X" },
};

function splitAbout(text = "") {
  const splitIndex = text.indexOf(". ");
  if (splitIndex < 0) return [text, ""];
  return [text.slice(0, splitIndex + 1), text.slice(splitIndex + 2)];
}

function IconLink({ href, label, children, delay, external = true }) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className="reveal group relative grid size-7 place-items-center rounded-full text-fg transition-colors duration-150 hover:bg-hover focus-visible:bg-hover"
      style={{ "--delay": `${delay}ms` }}
    >
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-[var(--tooltip-bg)] px-2 py-0.5 text-[11px] leading-[1.45] text-[var(--tooltip-fg)] opacity-0 transition-[opacity,transform] duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      >
        {label}
      </span>
    </a>
  );
}

export default function Profile() {
  const configData = getConfigData();
  const isAvailable = configData.status === "on";
  const [bioLead, bioRest] = splitAbout(configData.aboutDesc);

  return (
    <header className="pb-10 pt-20 min-[810px]:pb-14">
      <div className="shell flex flex-col gap-6 min-[810px]:gap-7">
        <div className="flex flex-col gap-4">
          <div className="reveal flex items-center justify-between gap-4">
            <img
              src={profile}
              alt={configData.name}
              width="64"
              height="64"
              fetchpriority="high"
              className="size-16 rounded-[18px] object-cover object-top"
            />
            <div className="flex items-center gap-1">
              <SoundToggle />
              <ThemeToggle />
            </div>
          </div>

          <div className="flex flex-col">
            <h1
              className="reveal text-display text-fg"
              style={{ "--delay": "90ms" }}
            >
              {configData.name}
            </h1>
            <p
              className="reveal text-display text-muted"
              style={{ "--delay": "140ms" }}
            >
              {configData.job}
            </p>
          </div>
        </div>

        <div
          className="reveal flex flex-wrap items-center gap-3"
          style={{ "--delay": "200ms" }}
        >
          <a
            href={configData.hireMeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex h-7 items-center overflow-hidden rounded-full bg-primary px-3 text-[13px] font-medium leading-none text-primary-fg"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[var(--primary-overlay)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
            />
            <span className="relative z-10">Work with me</span>
          </a>

          <div className="flex items-center gap-1">
            {configData.social.map(({ icon, link }, index) => {
              const entry = SOCIAL_ICONS[icon];
              if (!entry) return null;
              const { Icon, label } = entry;
              return (
                <IconLink
                  key={label}
                  href={link}
                  label={label}
                  delay={260 + index * 40}
                >
                  <Icon aria-hidden="true" size={14} />
                </IconLink>
              );
            })}
            <IconLink
              href={`mailto:${configData.email}`}
              label="Email"
              delay={260 + configData.social.length * 40}
              external={false}
            >
              <FiMail aria-hidden="true" size={14} />
            </IconLink>
          </div>
        </div>

        <div className="flex flex-col gap-5 text-body-copy text-body">
          <p className="reveal" style={{ "--delay": "320ms" }}>
            {bioLead}
          </p>
          {bioRest && (
            <p className="reveal" style={{ "--delay": "380ms" }}>
              {bioRest}
            </p>
          )}
        </div>

        {isAvailable && (
          <p
            className="reveal text-body-copy text-body"
            style={{ "--delay": "440ms" }}
          >
            Currently available for new projects.{" "}
            <a
              href={`mailto:${configData.email}`}
              className="text-fg underline decoration-line underline-offset-4 transition-colors duration-150 hover:decoration-fg"
            >
              Let's talk.
            </a>
          </p>
        )}
      </div>
    </header>
  );
}
