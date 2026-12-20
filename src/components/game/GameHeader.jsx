import ScoreBoard from "./ScoreBoard.jsx";
import Timer from "./Timer.jsx";

export default function GameHeader({ score, seconds, roundSeconds }) {
  return (
    <dl className="grid grid-cols-2 gap-3">
      <ScoreBoard score={score} />
      <Timer seconds={seconds} roundSeconds={roundSeconds} />
    </dl>
  );
}
