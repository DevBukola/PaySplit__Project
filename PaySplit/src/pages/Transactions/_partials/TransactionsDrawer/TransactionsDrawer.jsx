import "./TransactionsDrawer.css";
import { useEffect } from "react";

const typeLabels = {
  wallet: "Wallet",
  beneficiary: "Beneficiary",
  salary: "Income",
};

function TransactionsDrawer({ transaction, onClose }) {
  // I close the drawer when the Escape key is pressed.
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKey);

    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const details = [
    ["Recipient / Destination", transaction.destination],
    ["Destination Type", typeLabels[transaction.kind]],
    ["Timestamp", `${transaction.date} at ${transaction.time}`],
    ["Settlement Reference", `Ref: ${transaction.reference}`],
  ];

  return (
    <div className="txDrawer__overlay" onClick={onClose}>
      {/* stopPropagation: clicking inside the drawer should not close it. */}
      <aside
        className="txDrawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="txDrawer-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="txDrawer__header">
          <h2 id="txDrawer-title" className="txDrawer__title">
            Transaction Details
          </h2>
          <button
            type="button"
            className="txDrawer__close"
            aria-label="Close"
            onClick={onClose}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="txDrawer__body">
          <div className="txDrawer__card">
            <div className="txDrawer__total">
              <p className="txDrawer__totalLabel">Total Disbursed Amount</p>
              <strong className="txDrawer__amount">{transaction.amount}</strong>
              <span className="txDrawer__status">{transaction.status}</span>
            </div>

            <dl className="txDrawer__list">
              {details.map(([label, value]) => (
                <div key={label} className="txDrawer__row">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="txDrawer__footer">
          <button type="button" className="txDrawer__export">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
            </svg>
            Export
          </button>
        </div>
      </aside>
    </div>
  );
}

export default TransactionsDrawer;
