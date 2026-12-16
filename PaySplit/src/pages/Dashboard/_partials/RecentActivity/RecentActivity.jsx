import { useState, useEffect } from "react";
import Card from "../../../../components/Card/Card";
import EmptyState from "../../../../components/EmptyState/EmptyState";
import "./RecentActivity.css";
import { getTransactions } from "../../../../service/transactionApi";
import { formatCurrency } from "../../../../utils/formatCurrency";

const tabs = [
  { id: "all", name: "All Transactions" },
  { id: "wallet", name: "Wallets" },
  { id: "beneficiary", name: "Beneficiaries" },
];

const getDisplayValue = (value) => {
  if (!value) return "N/A";
  if (typeof value === "string" || typeof value === "number") return value;
  if (typeof value === "object") {
    return value.name || value.title || value.type || "N/A";
  }
  return "N/A";
};

export default function RecentActivity({ triggerRefresh }) {
  const [tab, setTab] = useState("all");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setLoading(true);

    const fetchTransactions = async () => {
      try {
        const response = await getTransactions({
          page: 1,
          limit: 5,
          type: tab,
          search: search.trim(),
        });

        console.log("Recent transactions:", response.data);

        setTransactions(response.data.data);
      } catch (error) {
        console.error(
          "Recent transactions error:",
          error.response?.data || error,
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [tab, search, triggerRefresh]);

  return (
    <Card
      title="Recent Activity & Splits"
      className="recentActivity-div"
      action={
        <div className="recentActivity__tools">
          <input
            type="search"
            className="recentActivity__search"
            placeholder="Search"
            aria-label="Search activity"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="recentActivity__tabs">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                className={
                  tab === item.id
                    ? "recentActivity__tab recentActivity__tab--active"
                    : "recentActivity__tab"
                }
                aria-pressed={tab === item.id}
                onClick={() => setTab(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      }
    >
      <div className="recentActivity__tableBox-div">
        <div className="recentActivity__tableBox">
          <table className="recentActivity__table">
            <thead>
              <tr>
                <th>Destination / Rule</th>
                <th>Category</th>
                <th>Date</th>
                <th>Status</th>
                <th>Amount</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td>{getDisplayValue(transaction.destination)}</td>
                  <td>{getDisplayValue(transaction.category)}</td>
                  <td>{getDisplayValue(transaction.date)}</td>
                  <td>
                    <span className="recentActivity__status">
                      {getDisplayValue(transaction.status)}
                    </span>
                  </td>
                  <td
                    className={
                      transaction.signedAmount < 0
                        ? "recentActivity__amount--out"
                        : "recentActivity__amount--in"
                    }
                  >
                    {formatCurrency(
                      transaction.signedAmount ?? transaction.amount ?? 0,
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {loading ? (
          <p className="recentActivity__message">Loading transactions...</p>
        ) : transactions.length === 0 ? (
          <EmptyState
            title="No activity yet"
            text="Activities will be displayed here."
          />
        ) : null}
      </div>
    </Card>
  );
}
