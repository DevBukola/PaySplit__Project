import { ChevronRight } from "lucide-react";
import "./CardStat.css";

/* The card with a title, a number(big) and a small note. The note is the children */
export default function StatCard({ title, value, children }) {
  return (
    <div className="statCard">
      <div className="statCard__top">
        <span>{title}</span>
        <ChevronRight size={16} />
      </div>
      <p className="statCard__value">{value}</p>
      <div className="statCard__note">{children}</div>
    </div>
  );
}
