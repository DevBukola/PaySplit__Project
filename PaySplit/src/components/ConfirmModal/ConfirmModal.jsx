import "./ConfirmModal.css";

export default function ConfirmModal({
  title = "Are you sure?",
  message,
  onConfirm,
  onCancel,
  loading = false,
  confirmLabel = "Delete",
  loadingLabel = "Deleting...",
}) {
  return (
    <div className="confirmModal__overlay">
      <div className="confirmModal">
        <h3>{title}</h3>
        <p>{message}</p>

        <div className="confirmModal__actions">
          <button
            type="button"
            className="confirmModal__cancel"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            type="button"
            className="confirmModal__confirm"
            onClick={onConfirm}
            disabled={loading}
          >
            {/* {loading ? "Deleting..." : "Delete"} */}
            {loading ? loadingLabel : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
