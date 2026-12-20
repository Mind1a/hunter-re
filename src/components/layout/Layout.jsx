import { useEffect, useRef } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

const navigationClass =
  "rounded-lg px-2 py-2 text-sm font-semibold text-muted motion-safe:transition-colors hover:text-copy aria-[current=page]:bg-white/7 aria-[current=page]:text-pulse sm:px-4";

const pageTitles = {
  "/": "Pulse Hunt",
  "/game": "Game",
  "/rules": "How to Play",
  "/results": "Results",
};

export default function Layout() {
  const { pathname } = useLocation();
  const pageTitle = pageTitles[pathname] ?? "Pulse Hunt";
  const mainContent = useRef(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    document.title = pageTitle === "Pulse Hunt" ? pageTitle : pageTitle + " | Pulse Hunt";

    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      window.scrollTo(0, 0);
      const heading = mainContent.current.querySelector("h1");
      (heading ?? mainContent.current).focus({ preventScroll: true });
    }
  }, [pageTitle, pathname]);

  return (
    <div className="arcade-background flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="fixed bottom-full left-4 z-20 rounded-lg bg-pulse px-4 py-2 text-sm font-bold text-night focus:top-4 focus:bottom-auto"
      >
        Skip to main content
      </a>
      <header className="border-b border-edge/80 bg-night/60">
        <div className="mx-auto flex min-h-17 max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-2 sm:px-8 lg:px-12">
          <Link to="/" className="flex items-center gap-2.5 font-display text-sm font-black tracking-wide sm:text-base">
            <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-pulse text-night">
              <span className="size-3.5 rounded-full border-2 border-current p-0.5">
                <span className="block size-full rounded-full bg-current" />
              </span>
            </span>
            Pulse Hunt
          </Link>
          <nav aria-label="Main navigation" className="flex items-center gap-0.5 sm:gap-1">
            <NavLink to="/" end className={navigationClass}>Home</NavLink>
            <NavLink to="/game" className={navigationClass}>Game</NavLink>
            <NavLink to="/rules" className={navigationClass}>Rules</NavLink>
            <NavLink to="/results" className={navigationClass}>Results</NavLink>
          </nav>
        </div>
      </header>

      <main
        id="main-content"
        ref={mainContent}
        tabIndex={-1}
        aria-label={pageTitle}
        className="mx-auto w-full max-w-7xl flex-1 px-5 sm:px-8 lg:px-12"
      >
        <Outlet />
      </main>

      <footer className="border-t border-edge/80 bg-night/40">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center px-5 py-3 text-sm text-muted sm:px-8 lg:px-12">
          <p>A <span className="font-bold text-copy">re-school</span> workshop game</p>
        </div>
      </footer>
    </div>
  );
}
