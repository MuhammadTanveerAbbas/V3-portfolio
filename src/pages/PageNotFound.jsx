import { Link } from "react-router-dom";

export default function PageNotFound() {
  return (
    <section className="pb-14 pt-24 min-[810px]:pt-28">
      <div className="shell flex flex-col gap-4">
        <p className="section-label">404</p>
        <h1 className="text-display text-fg">Page not found</h1>
        <p className="text-body-copy text-body">
          <Link
            to="/"
            className="text-fg underline decoration-line underline-offset-4 transition-colors duration-150 hover:decoration-fg"
          >
            Go home
          </Link>
        </p>
      </div>
    </section>
  );
}
