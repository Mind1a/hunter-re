export default function GameCell({ isTarget, position, label, onClick }) {
  const cellClass = isTarget ? "target-cell border-pulse" : "game-cell border-edge";
  const className = "grid aspect-square place-items-center rounded-[18%] border " + cellClass;
  const targetMark = (
    <span aria-hidden="true" className="grid size-[52%] place-items-center rounded-full border-2 border-[#155c51]">
      <span className="grid size-[74%] place-items-center rounded-full border border-[#155c51]">
        <span className="size-[30%] rounded-full bg-[#155c51]" />
      </span>
    </span>
  );

  if (onClick) {
    function ignoreHeldKey(event) {
      if (event.repeat && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
      }
    }

    return (
      <button
        type="button"
        className={className + " cursor-pointer touch-manipulation hover:brightness-105 active:brightness-95"}
        style={position}
        aria-label={label}
        onClick={onClick}
        onKeyDown={ignoreHeldKey}
        autoFocus
      >
        {targetMark}
      </button>
    );
  }

  return (
    <div className={className} style={position}>
      {isTarget && targetMark}
    </div>
  );
}
