import { Link } from "react-router-dom";

const baseClass =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border px-3 py-3 text-sm font-bold motion-safe:transition-colors sm:px-5";

export default function Button({ to, variant = "primary", children, onClick, disabled = false }) {
  const variantClass = variant === "primary"
    ? "border-pulse bg-pulse text-night hover:border-emerald-200 hover:bg-emerald-200"
    : "border-control-edge bg-panel/70 text-copy hover:border-cyan hover:bg-panel";
  const className = baseClass + " " + variantClass;

  if (!to) {
    const buttonClass = disabled
      ? baseClass + " cursor-not-allowed border-edge bg-panel text-muted"
      : className + " cursor-pointer";

    return (
      <button
        type="button"
        className={buttonClass}
        onClick={onClick}
        disabled={disabled}
      >
        {children}
      </button>
    );
  }

  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}
