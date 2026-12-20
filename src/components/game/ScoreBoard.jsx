export default function ScoreBoard({ score }) {
  return (
    <div aria-live="polite" aria-atomic="true" className="rounded-xl border border-edge bg-night/55 p-3 sm:p-4">
      <dt className="text-sm font-semibold text-muted">Score</dt>
      <dd className="mt-1 font-display text-3xl font-black tabular-nums text-pulse">{score}</dd>
    </div>
  );
}
