import { getConfigData } from "../data/configReader";

function backToTop() {
  const reduceMotion = window
    .matchMedia("(prefers-reduced-motion: reduce)")
    .matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
}

export default function Footer() {
  const configData = getConfigData();

  return (
    <footer className="pb-6 pt-14 min-[810px]:pb-12">
      <div className="shell">
        <div className="flex items-center justify-between gap-3 border-t border-line pt-5 text-[12px] leading-[1.65] tracking-[-0.01em]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
            <span className="whitespace-nowrap">
              © {new Date().getFullYear()} {configData.name}
            </span>
          </div>
          <button
            type="button"
            onClick={backToTop}
            className="inline-flex min-h-6 shrink-0 items-center whitespace-nowrap text-fg underline decoration-line underline-offset-4 transition-colors duration-150 hover:decoration-fg"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
