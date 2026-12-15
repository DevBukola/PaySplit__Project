import "./TransactionsTable.css";
import { useState, Fragment } from "react";

const pageNumbers = [1, 2, 3, 4, 5, 10];

function TransactionsTable({ rows, onSelect }) {
  const [page, setPage] = useState(1);

  const goPrev = () => {
    const index = pageNumbers.indexOf(page);
    if (index > 0) setPage(pageNumbers[index - 1]);
  };

  const goNext = () => {
    const index = pageNumbers.indexOf(page);
    if (index < pageNumbers.length - 1) setPage(pageNumbers[index + 1]);
  };

  return (
    <>
      <div className="txTable__card">
        {/* This box lets the table scroll sideways on a phone. */}
        <div className="txTable__box">
          <table className="txTable__table">
            <thead>
              <tr>
                <th className="txTable__check">
                  <input type="checkbox" aria-label="Select all transactions" />
                </th>
                <th>Reference</th>
                <th>Destination</th>
                <th>Category</th>
                <th>Date</th>
                <th>Status</th>
                <th>Amount</th>
                <th className="txTable__more"></th>
              </tr>
            </thead>

            <tbody>
              {rows.length === 0 && (
                <tr>
                  <td colSpan={8} className="txTable__empty">
                    No transactions found.
                  </td>
                </tr>
              )}

              {rows.map((row) => (
                <tr
                  key={row.id}
                  className="txTable__row"
                  onClick={() => onSelect(row)}
                >
                  <td className="txTable__check">
                    {/* stopPropagation: ticking the box should not open the drawer. */}
                    <input
                      type="checkbox"
                      aria-label={`Select ${row.destination}`}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </td>
                  <td>{row.reference}</td>
                  <td>
                    <span className="txTable__destination">
                      <span
                        className={`txTable__icon txTable__icon--${row.kind}`}
                      >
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
                          <circle cx="12" cy="12" r="9" />
                          <path d="M9 15l6-6M10 9h5v5" />
                        </svg>
                      </span>
                      {row.destination}
                    </span>
                  </td>
                  <td>
                    <span className="txTable__category">{row.category}</span>
                  </td>
                  <td>
                    {row.date} | {row.time}
                  </td>
                  <td>
                    <span className="txTable__status">{row.status}</span>
                  </td>
                  <td>
                    <span
                      className={`txTable__amount txTable__amount--${row.kind}`}
                    >
                      {row.kind === "salary" ? "" : "-"}
                      {row.amount}
                    </span>
                  </td>
                  <td className="txTable__more">
                    <button
                      type="button"
                      className="txTable__chevron"
                      aria-label={`View details of ${row.destination}`}
                    >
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
                        <path d="M9 6l6 6-6 6" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="txTable__footer">
        <p className="txTable__count">
          Showing {rows.length} of 2,045 activity entries
        </p>

        <div className="txTable__pages">
          <button
            type="button"
            className="txTable__arrow"
            aria-label="Previous page"
            disabled={page === 1}
            onClick={goPrev}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>

          {pageNumbers.map((number) => (
            <Fragment key={number}>
              {number === 10 && <span className="txTable__dots">...</span>}
              <button
                type="button"
                className={
                  page === number
                    ? "txTable__page txTable__page--active"
                    : "txTable__page"
                }
                aria-current={page === number ? "page" : undefined}
                onClick={() => setPage(number)}
              >
                {number}
              </button>
            </Fragment>
          ))}

          <button
            type="button"
            className="txTable__arrow"
            aria-label="Next page"
            disabled={page === 10}
            onClick={goNext}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}

export default TransactionsTable;
