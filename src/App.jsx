import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ClickSplash from "./components/ClickSplash";
import ClickSound from "./components/ClickSound";
import SiteRoutes from "./routes/SiteRoutes";

function App() {
  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-control focus:bg-page focus:px-4 focus:py-2 focus:text-sm focus:text-fg focus:ring-1 focus:ring-line"
      >
        Skip to content
      </a>
      <Navbar />
      <ClickSplash />
      <ClickSound />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <SiteRoutes />
      </main>
      <Footer />
    </div>
  );
}

export default App;
