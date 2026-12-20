import GameCell from "./GameCell.jsx";

export const CELL_COUNT = 25;
const cellNumbers = Array.from({ length: CELL_COUNT }, (_, index) => index + 1);

export default function GameBoard({ targetCell, onTargetClick }) {
  const targetPosition = targetCell === null ? null : {
    gridRow: Math.ceil(targetCell / 5),
    gridColumn: ((targetCell - 1) % 5) + 1,
  };
  const targetLabel = targetPosition
    ? `Target in row ${targetPosition.gridRow}, column ${targetPosition.gridColumn}.`
    : "";

  let boardLabel = "5 by 5 board. No active target.";
  if (targetPosition) boardLabel = `5 by 5 board preview. ${targetLabel}`;
  if (onTargetClick) boardLabel = "5 by 5 game board";

  return (
    <div
      role={onTargetClick ? "group" : "img"}
      aria-label={boardLabel}
      className="grid grid-cols-5 gap-1.5 rounded-xl border border-edge bg-night/80 p-1.5 sm:gap-2.5 sm:p-3"
    >
      {/* Move the same target button so it keeps keyboard focus between hits. */}
      {targetPosition && (
        <GameCell
          isTarget
          position={targetPosition}
          label={targetLabel}
          onClick={onTargetClick && (() => onTargetClick(targetCell))}
        />
      )}
      {cellNumbers
        .filter((cellNumber) => cellNumber !== targetCell)
        .map((cellNumber) => <GameCell key={cellNumber} />)}
    </div>
  );
}
