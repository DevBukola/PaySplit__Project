import { useState, useEffect } from "react";
import CustomModal from "../../../../components/CustomModal/CustomModal";
import ReusableBtn from "../../../../components/ReusableBtn/ReusableBtn";
import {
  getWalletCategories,
  getWalletColors,
  createWallet,
  updateWallet,
} from "../../../../service/walletApi";
import "../../../Setup/_partials/WalletStep/WalletStep.css";

export default function CreateWalletModal({ wallet, onClose, onCreated }) {
  const [name, setName] = useState(wallet?.name || "");
  const [categoryId, setCategoryId] = useState(wallet?.category?.id || "");
  const [target, setTarget] = useState(
    wallet?.targetAmount ? String(wallet.targetAmount / 100) : "",
  );
  const [noTarget, setNoTarget] = useState(
    wallet ? !wallet.targetAmount : false,
  );
  const [color, setColor] = useState(wallet?.accentColor || "green");
  const [categories, setCategories] = useState([]);
  const [colors, setColors] = useState([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getWalletCategories().then((res) => setCategories(res.data));
    getWalletColors().then((res) => setColors(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !categoryId) {
      setError("Enter a wallet name and choose a category.");
      return;
    }

    if (!noTarget && !(Number(target) > 0)) {
      setError("Enter a target amount or tick No Targeted Amount.");
      return;
    }

    setSaving(true);

    try {
      const data = {
        name: name.trim(),
        categoryId,
        accentColor: color,
        targetAmount: noTarget ? null : Math.round(Number(target) * 100),
      };

      if (wallet) {
        await updateWallet(wallet.id, data);
      } else {
        await createWallet(data);
      }
      onCreated();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create wallet.");
      setSaving(false);
    }
  };

  return (
    <CustomModal
      title={wallet ? "Edit Wallet" : "Create New Wallet"}
      subtitle="Set up a place for your money"
      onClose={onClose}
    >
      <form className="wallet__form" onSubmit={handleSubmit}>
        <div className="wallet__fields">
          <div className="wallet__row">
            <div className="wallet__field">
              <label className="wallet__label" htmlFor="newWalletName">
                Wallet Name *
              </label>
              <input
                id="newWalletName"
                className="wallet__input"
                placeholder="e.g Children school fees"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="wallet__field">
              <label className="wallet__label" htmlFor="newWalletCategory">
                Select Category
              </label>
              <select
                id="newWalletCategory"
                className="wallet__input"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
              >
                <option value="">Select a category</option>
                {categories.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="wallet__row">
            <div className="wallet__field">
              <label className="wallet__label" htmlFor="newWalletTarget">
                Budget Target Amount (₦)
              </label>
              <input
                id="newWalletTarget"
                className="wallet__input"
                inputMode="decimal"
                placeholder="e.g 1500000"
                value={target}
                disabled={noTarget}
                onChange={(e) => setTarget(e.target.value)}
              />
              <label className="wallet__check">
                <input
                  type="checkbox"
                  checked={noTarget}
                  onChange={(e) => {
                    setNoTarget(e.target.checked);
                    setTarget("");
                  }}
                />
                No Targeted Amount
              </label>
            </div>

            <div className="wallet__field">
              <label className="wallet__label" htmlFor="newWalletColor">
                Accent Color
              </label>
              <select
                id="newWalletColor"
                className="wallet__input"
                value={color}
                onChange={(e) => setColor(e.target.value)}
              >
                {colors.map((item) => (
                  <option key={item.key} value={item.key}>
                    {item.key.charAt(0).toUpperCase() + item.key.slice(1)}
                  </option>
                ))}
              </select>
            </div>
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
            {saving ? "Saving..." : "Save"}
          </ReusableBtn>
        </div>
      </form>
    </CustomModal>
  );
}
