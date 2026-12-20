import Button from "../components/common/Button.jsx";

export default function ResultsPage({ results }) {
  return (
    <section className="mx-auto max-w-2xl py-10 sm:py-14 lg:py-18">
      <div className="board-preview rounded-2xl border border-edge px-4 py-8 text-center sm:p-10">
        <h1 tabIndex={-1} className="font-display text-4xl font-black tracking-tight sm:text-6xl">
          {results ? "Game Over" : "Results"}
        </h1>

        {results ? (
          <dl className="mt-7 grid grid-cols-2 gap-2 text-left sm:gap-4">
            <div className="rounded-xl border border-pulse/25 bg-night/65 p-3 sm:p-5">
              <dt className="text-sm font-semibold text-muted">Final score</dt>
              <dd className="mt-1 font-display text-4xl font-black tabular-nums text-pulse sm:text-5xl">{results.finalScore}</dd>
            </div>
            <div className="rounded-xl border border-edge bg-night/65 p-3 sm:p-5">
              <dt className="text-sm font-semibold text-muted">Personal best</dt>
              <dd className="mt-1 font-display text-4xl font-black tabular-nums text-cyan sm:text-5xl">{results.personalBest}</dd>
            </div>
          </dl>
        ) : (
          <p className="mt-4 text-muted">Finish a round to see your score here.</p>
        )}

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button to="/game">
            <span aria-hidden="true" className="play-icon" />
            {results ? "Play Again" : "Play Game"}
          </Button>
          <Button to="/" variant="secondary">Back to Home</Button>
        </div>
      </div>
    </section>
  );
}
