import { useState, useEffect } from "react";
import { getWalletTransactions } from "../../../../service/walletApi";
import { formatCurrency } from "../../../../utils/formatCurrency";
import { formatDateTime } from "../../../../utils/formatDate";
import "./WalletHistory.css";

const filters = [
  { id: "all", name: "All" },
  { id: "in", name: "Allocated" },
  { id: "out", name: "Moved" },
];

export default function WalletHistory({ walletId, refresh }) {
  const [rows, setRows] = useState([]);
  const [pagination, setPagination] = useState({ pages: 1, total: 0 });
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getWalletTransactions(walletId, { page, limit: 10 })
      .then((response) => {
        setRows(response.data.data);
        setPagination(response.data.pagination);
        setError("");
      })
      .catch(() => setError("Unable to load transactions."))
      .finally(() => setLoading(false));
  }, [walletId, page, refresh]);

  const visibleRows = rows.filter((row) => {
    const matchesFilter = filter === "all" || row.direction === filter;
    const text = `${row.reference} ${row.title}`.toLowerCase();
    return matchesFilter && text.includes(search.trim().toLowerCase());
  });

  return (
    <div className="walletHistory">
      <div className="walletHistory__top">
        <h3>Wallet Transaction History</h3>

        <div className="walletHistory__tools">
          <input
            className="walletHistory__search"
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="walletHistory__filters">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={filter === item.id ? "active" : ""}
                onClick={() => setFilter(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="walletHistory__scroll">
        <table className="walletHistory__table">
          <thead>
            <tr>
              <th>Reference</th>
              <th>Destination</th>
              <th>Category</th>
              <th>Date</th>
              <th>Status</th>
              <th>Amount</th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan={6}>Loading transactions...</td>
              </tr>
            )}

            {!loading && error && (
              <tr>
                <td colSpan={6}>{error}</td>
              </tr>
            )}

            {!loading && !error && visibleRows.length === 0 && (
              <tr>
                <td colSpan={6}>No transactions found.</td>
              </tr>
            )}

            {!loading &&
              !error &&
              visibleRows.map((row) => (
                <tr key={row.id}>
                  <td>{row.reference}</td>
                  <td>{row.title}</td>
                  <td>
                    <span className="walletHistory__pill">
                      {row.category?.name || "N/A"}
                    </span>
                  </td>
                  <td>{formatDateTime(row.createdAt)}</td>
                  <td>
                    <span
                      className={`walletHistory__status walletHistory__status--${row.status}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td
                    className={
                      row.signedAmount < 0
                        ? "walletHistory__out"
                        : "walletHistory__in"
                    }
                  >
                    {row.signedAmount < 0 ? "-" : "+"}
                    {formatCurrency(Math.abs(row.signedAmount))}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <div className="walletHistory__footer">
        <p>
          Showing {visibleRows.length} of {pagination.total} activity entries
        </p>

        <div className="walletHistory__pages">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </button>
          <span>
            {page} / {pagination.pages}
          </span>
          <button
            type="button"
            disabled={page >= pagination.pages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
