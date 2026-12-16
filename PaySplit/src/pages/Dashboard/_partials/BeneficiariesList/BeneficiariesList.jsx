import { useEffect, useState } from "react";
import Card from "../../../../components/Card/Card";
import EmptyState from "../../../../components/EmptyState/EmptyState";
import ConfirmModal from "../../../../components/ConfirmModal/ConfirmModal";
import {
  getBeneficiaries,
  deleteBeneficiary,
} from "../../../../service/beneficiaryApi";
import "./BeneficiariesList.css";

export default function BeneficiariesList({
  triggerRefresh,
  onBeneficiaryChange,
}) {
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBeneficiaries = async () => {
      try {
        setLoading(true);
        const response = await getBeneficiaries();
        setBeneficiaries(response.data.data || []);
      } catch (error) {
        setError(
          error.response?.data?.message || "Unable to load beneficiaries.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBeneficiaries();
  }, [triggerRefresh]);

  const handleDelete = async () => {
    try {
      setDeletingId(selectedId);
      setError("");

      await deleteBeneficiary(selectedId);

      setBeneficiaries((prev) =>
        prev.filter((beneficiary) => beneficiary.id !== selectedId),
      );

      setShowConfirm(false);
      setSelectedId(null);
      onBeneficiaryChange?.();
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to delete beneficiary.",
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <Card title="Beneficiaries" className="beneficiariesList">
      {loading ? (
        <p>Loading beneficiaries...</p>
      ) : error ? (
        <p className="beneficiariesList__error">{error}</p>
      ) : beneficiaries.length === 0 ? (
        <EmptyState
          title="No beneficiaries yet"
          text="Your saved beneficiaries will appear here."
        />
      ) : (
        <div className="beneficiariesList__items">
          {beneficiaries.map((beneficiary) => (
            <div className="beneficiariesList__item" key={beneficiary.id}>
              <div>
                <h4>{beneficiary.accountName}</h4>
                <p>{beneficiary.bankName}</p>
                <p>{beneficiary.maskedAccountNumber}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedId(beneficiary.id);
                  setShowConfirm(true);
                }}
                disabled={deletingId === beneficiary.id}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      {showConfirm && (
        <ConfirmModal
          title="Delete Beneficiary?"
          message="Are you sure you want to delete this beneficiary? This action cannot be undone."
          onConfirm={handleDelete}
          onCancel={() => {
            setShowConfirm(false);
            setSelectedId(null);
          }}
          loading={deletingId === selectedId}
        />
      )}
    </Card>
  );
}
