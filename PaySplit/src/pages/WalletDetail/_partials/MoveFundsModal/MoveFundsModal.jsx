import { useState } from "react";
import CustomModal from "../../../../components/CustomModal/CustomModal";
import ReusableBtn from "../../../../components/ReusableBtn/ReusableBtn";
import { moveWalletFunds } from "../../../../service/walletApi";
import { formatCurrency } from "../../../../utils/formatCurrency";
import "../../../Setup/_partials/WalletStep/WalletStep.css";

export default function MoveFundsModal({ wallet, onClose, onMoved }) {
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const available = wallet.stats?.availableBalance ?? 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const kobo = Math.round(Number(amount) * 100);

    if (!(kobo > 0)) {
      setError("Enter an amount greater than zero.");
      return;
    }

    if (kobo > available) {
      setError("The amount is more than the available balance.");
      return;
    }

    setSaving(true);

    try {
      await moveWalletFunds(wallet.id, { amount: kobo });
      onMoved();
    } catch (err) {
      const message = err.response?.data?.message;
      setError(
        Array.isArray(message)
          ? message.join(", ")
          : message || "Unable to move funds.",
      );
      setSaving(false);
    }
  };

  return (
    <CustomModal
      title="Move to Salary Account"
      subtitle="Send money from this wallet back to your salary account"
      onClose={onClose}
    >
      <form className="wallet__form" onSubmit={handleSubmit}>
        <div className="wallet__fields">
          <p className="walletDetail__summary">
            <span>From</span>
            <strong>{wallet.name}</strong>
          </p>
          <p className="walletDetail__summary">
            <span>To</span>
            <strong>Salary account</strong>
          </p>
          <p className="walletDetail__summary">
            <span>Available</span>
            <strong>{formatCurrency(available)}</strong>
          </p>

          <div className="wallet__field">
            <label className="wallet__label" htmlFor="moveAmount">
              Amount (₦)
            </label>
            <input
              id="moveAmount"
              className="wallet__input"
              inputMode="decimal"
              placeholder="e.g 10000"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setError("");
              }}
            />
          </div>

          {error && <p className="wallet__error">{error}</p>}
        </div>

        <div className="wallet__footer">
          <button
            type="button"
            className="wallet__btn-outline"
            onClick={onClose}
          >
            Cancel
          </button>
          <ReusableBtn type="submit">
            {saving ? "Moving..." : "Move to Salary Account"}
          </ReusableBtn>
        </div>
      </form>
    </CustomModal>
  );
}
