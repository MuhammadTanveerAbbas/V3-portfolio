import { TECH_ICONS } from "../lib/tech-icons";
import Reveal from "./Reveal";

const FOCUS = [
  {
    title: "Web software",
    detail: "B2B products, built end to end.",
    category: "B2B",
    brands: ["React", "Node.js", "Express", "Vite"],
  },
  {
    title: "SaaS MVPs",
    detail: "From first idea to shipped product.",
    category: "Product",
    brands: ["Next.js", "Supabase", "Stripe", "Vercel"],
  },
  {
    title: "Scalable front ends",
    detail: "Structured to grow with the product.",
    category: "Front end",
    brands: ["TypeScript", "React Router", "React Query", "Zod"],
  },
  {
    title: "Responsive by default",
    detail: "Sharp on phone, tablet and desktop.",
    category: "Mobile",
    brands: ["Tailwind CSS", "Radix UI", "Framer", "PostCSS"],
  },
];

const ARC_OFFSETS = [6, -5, 3, -7];
const TILE_TILTS = [-10, -3, 4, 11];

export default function Focus() {
  return (
    <section
      id="services"
      aria-labelledby="services-label"
      className="scroll-mt-20 pb-14 min-[810px]:pb-16"
    >
      <div className="shell flex flex-col">
        <Reveal as="h2" id="services-label" className="section-label">
          Services
        </Reveal>
        <Reveal
          as="ul"
          delay={80}
          className="services-list mt-4 flex flex-col gap-4"
        >
          {FOCUS.map(({ title, detail, category, brands }) => (
            <li
              key={title}
              className="group relative -mx-2 rounded-xl px-2 py-1.5 transition-colors duration-200 hover:z-10 hover:bg-hover"
            >
              <h3 className="text-[16px] font-medium leading-6 tracking-[-0.01em] text-fg">
                {title}
              </h3>
              <p className="text-[14px] leading-[22px] tracking-[-0.01em] text-label">
                {detail}
              </p>

              <span
                aria-hidden="true"
                className="service-preview pointer-events-none absolute overflow-hidden rounded-xl border border-line bg-page"
              >
                <span className="relative flex h-28 items-center justify-center overflow-hidden bg-surface">
                  {brands.map((brand, index) => {
                    const Icon = TECH_ICONS[brand];
                    if (!Icon) return null;
                    return (
                      <span
                        key={brand}
                        className="preview-tile grid size-12 place-items-center rounded-[10px] border border-line bg-page text-fg"
                        style={{
                          marginLeft: index ? "-14px" : 0,
                          zIndex: brands.length - index,
                          "--arc-y": `${ARC_OFFSETS[index]}px`,
                          "--tilt": `${TILE_TILTS[index]}deg`,
                          "--delay": `${index * 45}ms`,
                        }}
                      >
                        <Icon aria-hidden="true" size={24} />
                      </span>
                    );
                  })}
                </span>
                <span className="flex items-center justify-between gap-2 border-t border-line px-3.5 py-2.5">
                  <span className="text-[13px] font-medium leading-none text-fg">
                    {title}
                  </span>
                  <span className="text-[11px] leading-none text-label">
                    {category}
                  </span>
                </span>
              </span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
