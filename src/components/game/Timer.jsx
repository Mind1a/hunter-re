export default function Timer({ seconds, roundSeconds }) {
  const timePercent = (seconds / roundSeconds) * 100;
  const isLow = seconds <= 5;
  const timeColor = isLow ? "text-amber-300" : "text-cyan";
  const barColor = isLow ? "bg-amber-300" : "bg-cyan";

  return (
    <div className="rounded-xl border border-edge bg-night/55 p-3 sm:p-4">
      <dt className="text-sm font-semibold text-muted">Time left</dt>
      <dd>
        <div className={"mt-1 font-display text-3xl font-black whitespace-nowrap tabular-nums " + timeColor}>
          {seconds} <span className="font-sans text-sm font-semibold text-muted">sec</span>
        </div>
        <div aria-hidden="true" className="mt-2 h-1 overflow-hidden rounded-full bg-edge">
          <div
            className={"h-full rounded-full motion-safe:transition-[width] motion-safe:duration-200 " + barColor}
            style={{ width: timePercent + "%" }}
          />
        </div>
      </dd>
    </div>
  );
}
