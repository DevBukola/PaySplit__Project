import { useState, useEffect } from "react";
import { Trash2 } from "lucide-react";
import ConfirmModal from "../../../../components/ConfirmModal/ConfirmModal";
import {
  getBeneficiaries,
  deleteBeneficiary,
} from "../../../../service/beneficiaryApi";
import { formatDate } from "../../../../utils/formatDate";
import "./BeneficiariesTab.css";

const filters = [
  { id: "all", name: "All" },
  { id: "active", name: "Active" },
  { id: "paused", name: "Paused" },
];

export default function BeneficiariesTab() {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ pages: 1, total: 0 });
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    getBeneficiaries({ page, limit: 10 })
      .then((response) => {
        setItems(response.data.data || []);
        setPagination(response.data.pagination);
        setError("");
      })
      .catch(() => setError("Unable to load beneficiaries."))
      .finally(() => setLoading(false));
  }, [page, reload]);

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError("");

    try {
      await deleteBeneficiary(selectedId);
      setReload((prev) => prev + 1);
    } catch (err) {
      setDeleteError(
        err.response?.data?.message || "Unable to delete beneficiary.",
      );
    } finally {
      setDeleting(false);
      setSelectedId(null);
    }
  };

  const visibleItems = items.filter((item) => {
    const matchesFilter = filter === "all" || item.status === filter;
    const text = `${item.accountName} ${item.bankName}`.toLowerCase();
    return matchesFilter && text.includes(search.trim().toLowerCase());
  });

  return (
    <div className="beneficiariesTab">
      <div className="beneficiariesTab__top">
        <h3>All Beneficiary</h3>

        <div className="beneficiariesTab__tools">
          <input
            className="beneficiariesTab__search"
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="beneficiariesTab__filters">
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

      {deleteError && <p className="beneficiariesTab__error">{deleteError}</p>}

      <div className="beneficiariesTab__scroll">
        <table className="beneficiariesTab__table">
          <thead>
            <tr>
              <th>Recipient / Entity</th>
              <th>Bank Name</th>
              <th>Account Number</th>
              <th>Category</th>
              <th>Next split</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan={6}>Loading beneficiaries...</td>
              </tr>
            )}

            {!loading && error && (
              <tr>
                <td colSpan={6}>{error}</td>
              </tr>
            )}

            {!loading && !error && visibleItems.length === 0 && (
              <tr>
                <td colSpan={6}>No beneficiaries found.</td>
              </tr>
            )}

            {!loading &&
              !error &&
              visibleItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.accountName}</td>
                  <td>{item.bankName}</td>
                  <td>{item.maskedAccountNumber}</td>
                  <td>
                    <span className="beneficiariesTab__pill">
                      {item.category?.name || "N/A"}
                    </span>
                  </td>
                  <td>
                    {item.nextSplitDate
                      ? formatDate(item.nextSplitDate)
                      : "Not scheduled"}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="beneficiariesTab__delete"
                      aria-label={`Delete ${item.accountName}`}
                      onClick={() => setSelectedId(item.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <div className="beneficiariesTab__footer">
        <p>
          Showing {visibleItems.length} of {pagination.total} entries
        </p>

        <div className="beneficiariesTab__pages">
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

      {selectedId && (
        <ConfirmModal
          title="Delete Beneficiary?"
          message="Are you sure you want to delete this beneficiary? Its split rule will be deleted too."
          onConfirm={handleDelete}
          onCancel={() => setSelectedId(null)}
          loading={deleting}
        />
      )}
    </div>
  );
}
