import "./Transactions.css";
import { useState } from "react";
import TransactionsTable from "./_partials/TransactionsTable/TransactionsTable";
import TransactionDrawer from "./_partials/TransactionsDrawer/TransactionsDrawer";

const filters = [
  { id: "all", name: "All" },
  { id: "wallet", name: "Wallet" },
  { id: "beneficiary", name: "Beneficiary" },
];

const sampleRows = [
  {
    reference: "PAY-20261025-9901",
    destination: "Dec Trip Fund Wallet",
    kind: "wallet",
    category: "Savings",
    date: "Nov 21, 2025",
    time: "12:00PM",
    status: "Success",
    amount: "₦850,000",
  },
  {
    reference: "PAY-20261025-9901",
    destination: "Transfer to Funke Adebayo",
    kind: "beneficiary",
    category: "Food & Drinks",
    date: "Nov 21, 2025",
    time: "12:00PM",
    status: "Success",
    amount: "₦850,000",
  },
  {
    reference: "PAY-20261025-9901",
    destination: "Transfer to Glory Adebayo",
    kind: "beneficiary",
    category: "Family Support",
    date: "Nov 21, 2025",
    time: "12:00PM",
    status: "Success",
    amount: "₦850,000",
  },
  {
    reference: "PAY-20261025-9901",
    destination: "Emergency Buffer Wallet",
    kind: "wallet",
    category: "Emergency",
    date: "Nov 21, 2025",
    time: "12:00PM",
    status: "Success",
    amount: "₦850,000",
  },
  {
    reference: "PAY-20261025-9901",
    destination: "Transfer from Talent Nation",
    kind: "salary",
    category: "Salary",
    date: "Nov 21, 2025",
    time: "12:00PM",
    status: "Success",
    amount: "₦850,000",
  },
];

// The design shows 10 rows, so I use the five twice and give each one its own id
const transactions = [...sampleRows, ...sampleRows].map((row, index) => ({
  ...row,
  id: index,
}));

function Transactions() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const visibleRows = transactions.filter((row) => {
    const text = search.trim().toLowerCase();

    const matchesFilter = filter === "all" || row.kind === filter;
    const matchesSearch =
      !text ||
      row.destination.toLowerCase().includes(text) ||
      row.reference.toLowerCase().includes(text);

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="transactions">
      {/* <div className="transactions__top">
        <div>
          <h1 className="transactions__title">Transactions</h1>
          <p className="transactions__crumbs">
            <span className="transactions__crumbLink">Dashboard</span> /
            Transactions
          </p>
        </div>

        <button type="button" className="transactions__export">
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
          Export Statement CSV
        </button>
      </div> */}

      <section className="transactions__outer">
        <div className="transactions__panel">
          <div className="transactions__head">
            <h2 className="transactions__heading">
              Transaction &amp; Splits History
            </h2>

            <div className="transactions__tools">
              <div className="transactions__searchWrap">
                <svg
                  className="transactions__searchIcon"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.3-4.3" />
                </svg>
                <input
                  type="search"
                  className="transactions__search"
                  placeholder="Search"
                  aria-label="Search transactions"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="transactions__filters">
                {filters.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={
                      filter === item.id
                        ? "transactions__filter transactions__filter--active"
                        : "transactions__filter"
                    }
                    aria-pressed={filter === item.id}
                    onClick={() => setFilter(item.id)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <TransactionsTable rows={visibleRows} onSelect={setSelected} />
        </div>
      </section>

      {selected && (
        <TransactionDrawer
          transaction={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

export default Transactions;
