import Button from "../components/common/Button.jsx";
import GameBoard from "../components/game/GameBoard.jsx";

export default function HomePage() {
  return (
    <section className="pb-8 pt-10 sm:pt-12">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
        <div>
          <p className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-cyan uppercase">
            <span aria-hidden="true" className="h-px w-7 bg-cyan" />
            Reaction arcade
          </p>
          <h1 tabIndex={-1} className="font-display text-[clamp(4rem,13vw,7.75rem)] leading-[0.84] font-black tracking-[-0.05em] uppercase">
            <span className="block">Pulse</span>{" "}
            <span className="block text-pulse">Hunt</span>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-muted sm:mt-8 sm:text-xl">
            Spot the pulse. Hit the target. Rack up points before time runs out.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
            <Button to="/game">
              <span aria-hidden="true" className="play-icon" />
              Play Game
            </Button>
            <Button to="/game" variant="secondary">
              How to Play <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </div>

        <figure className="board-preview w-full max-w-[31rem] rounded-2xl border border-edge p-3.5 sm:p-5 lg:justify-self-end">
          <div className="mb-3 flex items-center justify-between gap-3 sm:mb-4">
            <span className="text-xs font-bold tracking-[0.18em] text-copy uppercase">Board preview</span>
            <span className="font-mono text-xs text-muted">5 × 5</span>
          </div>
          <GameBoard targetCell={13} />
          <figcaption className="mt-3 flex items-center gap-2.5 text-sm text-muted sm:mt-4">
            <span aria-hidden="true" className="size-2 rounded-full bg-pulse shadow-[0_0_8px_#63f4cf70]" />
            Highlighted target
          </figcaption>
        </figure>
      </div>

      <dl className="mt-8 grid grid-cols-3 divide-x divide-edge rounded-2xl border border-edge bg-panel/65">
        <div className="px-3 py-4 sm:px-6">
          <dt className="text-xs text-muted sm:text-sm">Round length</dt>
          <dd className="mt-1 font-display text-lg font-black sm:text-2xl">30 sec</dd>
        </div>
        <div className="px-3 py-4 sm:px-6">
          <dt className="text-xs text-muted sm:text-sm">Per target</dt>
          <dd className="mt-1 font-display text-lg font-black sm:text-2xl">+10 pts</dd>
        </div>
        <div className="px-3 py-4 sm:px-6">
          <dt className="text-xs text-muted sm:text-sm">Board size</dt>
          <dd className="mt-1 font-display text-lg font-black sm:text-2xl">14 cells</dd>
        </div>
      </dl>
    </section>
  );
}
