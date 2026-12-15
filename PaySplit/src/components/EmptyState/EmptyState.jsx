import "./EmptyState.css";

/* This shows when there is nothing to display yet. */
export default function EmptyState({ title, text, children }) {
  return (
    <div className="emptyState">
      <p className="emptyState__title">{title}</p>
      <p className="emptyState__text">{text}</p>
      {children}
    </div>
  );
}
