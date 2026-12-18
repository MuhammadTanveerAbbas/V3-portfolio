import { Link } from "react-router-dom";

const QUICK_LINKS = [
  { label: "Work", to: "/#work" },
  { label: "FAQ", to: "/#faq" },
  { label: "Contact", to: "/#contact" },
];

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className="size-4 shrink-0 text-label transition-transform duration-200 ease-out group-hover:translate-x-0.5"
    >
      <path
        d="m6 3.5 4.5 4.5L6 12.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function PageNotFound() {
  return (
    <section
      aria-labelledby="notfound-title"
      className="pb-16 pt-24 min-[810px]:pb-24 min-[810px]:pt-28"
    >
      <div className="shell flex flex-col">
        <div className="reveal flex items-center gap-3">
          <p className="section-label">404</p>
          <span
            aria-hidden="true"
            className="min-w-4 flex-1 border-b border-dotted [border-color:var(--dotted)]"
          />
          <p className="section-label">Page not found</p>
        </div>

        <h1
          id="notfound-title"
          className="reveal mt-5 text-balance text-display text-fg"
          style={{ "--delay": "80ms" }}
        >
          This page doesn&rsquo;t exist.
        </h1>

        <p
          className="reveal mt-2 text-pretty text-body-copy text-body"
          style={{ "--delay": "140ms" }}
        >
          The link may be broken, or the page moved. Here are the quickest ways
          back.
        </p>

        <div className="reveal mt-6" style={{ "--delay": "200ms" }}>
          <Link
            to="/"
            className="group relative inline-flex h-8 items-center overflow-hidden rounded-full bg-primary px-3.5 text-[13px] font-medium leading-none text-primary-fg min-[810px]:h-7 min-[810px]:px-3"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[var(--primary-overlay)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
            />
            <span className="relative z-10">Go home</span>
          </Link>
        </div>

        <ul
          className="stack-list reveal mt-10 flex flex-col gap-[2px] border-t border-line pt-2"
          style={{ "--delay": "260ms" }}
        >
          {QUICK_LINKS.map(({ label, to }) => (
            <li key={label} className="relative">
              <Link
                to={to}
                className="group flex min-h-[36.8px] items-center gap-2.5 text-body-copy"
              >
                <span className="relative z-10 text-fg">{label}</span>
                <span
                  aria-hidden="true"
                  className="relative z-10 mx-1 min-w-4 flex-1 border-b border-dotted [border-color:var(--dotted)]"
                />
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
