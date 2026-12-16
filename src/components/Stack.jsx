import {
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import Reveal from "./Reveal";

const STACK = [
  { name: "React", role: "Library", Icon: SiReact },
  { name: "Next.js", role: "Framework", Icon: SiNextdotjs },
  { name: "Tailwind", role: "CSS", Icon: SiTailwindcss },
  { name: "TypeScript", role: "Language", Icon: SiTypescript },
  { name: "Node.js", role: "Runtime", Icon: SiNodedotjs },
];

export default function Stack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-label"
      className="scroll-mt-20 pb-14 min-[810px]:pb-16"
    >
      <div className="shell flex flex-col">
        <Reveal as="h2" id="stack-label" className="section-label">
          Stack
        </Reveal>
        <Reveal
          as="ul"
          delay={80}
          className="stack-list mt-3 flex flex-col gap-[2px]"
        >
          {STACK.map(({ name, role, Icon }) => (
            <li
              key={name}
              className="relative flex min-h-[36.8px] items-center gap-2.5 rounded-xl"
            >
              <span className="relative z-10 grid size-5 shrink-0 place-items-center rounded-[6px] border border-line bg-surface text-fg">
                <Icon aria-hidden="true" size={13} />
              </span>
              <span className="relative z-10 text-body-copy text-fg">
                {name}
              </span>
              <span
                aria-hidden="true"
                className="relative z-10 mx-1 min-w-4 flex-1 border-b border-dotted [border-color:var(--dotted)]"
              />
              <span className="relative z-10 text-body-copy text-label">
                {role}
              </span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
