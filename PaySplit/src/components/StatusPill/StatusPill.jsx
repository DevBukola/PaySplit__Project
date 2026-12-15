import "./StatusPill.css";

/* the small coloured label, type can be "green", "red" or "grey" */
export default function StatusPill({ type = "grey", children }) {
  return <span className={`statusPill statusPill--${type}`}>{children}</span>;
}
