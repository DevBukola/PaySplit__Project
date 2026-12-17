import Card from "../../../../components/Card/Card";
import EmptyState from "../../../../components/EmptyState/EmptyState";
import { useEffect, useState } from "react";
import { getWallets, deleteWallet } from "../../../../service/walletApi";
import { formatCurrency } from "../../../../utils/formatCurrency";
import { getCategoryIcon } from "../../../../utils/categoryIcons";
import "./WalletsList.css";
import ConfirmModal from "../../../../components/ConfirmModal/ConfirmModal";

export default function WalletsList({
  triggerRefresh,
  onWalletChange,
  onCreateWallet,
}) {
  const [wallets, setWallets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [deleteError, setDeleteError] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedWalletId, setSelectedWalletId] = useState(null);

  useEffect(() => {
    const fetchWallets = async () => {
      try {
        const response = await getWallets();
        console.log("Wallet details:", wallets);
        setWallets(response.data);
      } catch (error) {
        console.error("Unable to fetch wallets:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWallets();
  }, [triggerRefresh]);

  const handleDelete = async () => {
    try {
      setDeletingId(selectedWalletId);
      setDeleteError("");

      await deleteWallet(selectedWalletId);

      setWallets((prev) =>
        prev.filter((wallet) => wallet.id !== selectedWalletId),
      );

      onWalletChange?.();
      setShowConfirm(false);
      setSelectedWalletId(null);
    } catch (error) {
      setDeleteError(
        error.response?.data?.message || "Unable to delete wallet.",
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <Card title="Wallets" className="wallets-div">
      {loading ? (
        <p>Loading wallets...</p>
      ) : wallets.length === 0 ? (
        <EmptyState
          title="No wallet yet"
          text="You have no wallet to display yet. Create a wallet"
        >
          <button
            type="button"
            className="walletsList__button"
            onClick={onCreateWallet}
          >
            Create Wallet
          </button>
        </EmptyState>
      ) : (
        <div className="walletsList__items">
          {deleteError && <p className="walletsList__error">{deleteError}</p>}
          {wallets.map((wallet) => {
            const Icon = getCategoryIcon(wallet.category.slug);

            return (
              <div
                key={wallet.id}
                className="walletsList__item"
                // style={{ backgroundColor: wallet.accentHex }}
                style={{
                  backgroundColor: `color-mix(in srgb, ${wallet.accentHex} 15%, white)`,
                }}
              >
                <div className="walletList__item-icon">
                  <div
                    className="walletsList__icon"
                    style={{ backgroundColor: wallet.accentHex }}
                  >
                    <Icon size={20} color="#fff" />
                  </div>
                  <div>
                    <h4>{wallet.name}</h4>
                    <p>{wallet.category.name}</p>
                  </div>
                </div>
                <div className="wallet__bal">
                  <p>{formatCurrency(wallet.balance)}</p>
                  {wallet.targetAmount > 0 && (
                    <small>Target: {formatCurrency(wallet.targetAmount)}</small>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedWalletId(wallet.id);
                      setShowConfirm(true);
                    }}
                    disabled={deletingId === wallet.id}
                  >
                    {deletingId === wallet.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
      {showConfirm && (
        <ConfirmModal
          title="Delete Wallet?"
          message="Are you sure you want to delete this wallet? This action cannot be undone."
          onConfirm={handleDelete}
          onCancel={() => {
            setShowConfirm(false);
            setSelectedWalletId(null);
          }}
          loading={deletingId === selectedWalletId}
        />
      )}
    </Card>
  );
}
