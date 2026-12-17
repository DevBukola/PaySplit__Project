import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getWallets } from "../../../../service/walletApi";
import { formatCurrency } from "../../../../utils/formatCurrency";
import { getCategoryIcon } from "../../../../utils/categoryIcons";
import { formatDate } from "../../../../utils/formatDate";
import "./WalletsTab.css";

export default function WalletsTab({ refresh }) {
  const [wallets, setWallets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getWallets()
      .then((response) => setWallets(response.data))
      .catch(() => setError("Unable to load wallets."))
      .finally(() => setLoading(false));
  }, [refresh]);

  return (
    <div>
      {loading && <p>Loading wallets...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && wallets.length === 0 && (
        <p>You have no wallets yet. Click Create Wallet to add one.</p>
      )}

      <div className="walletsTab__grid">
        {wallets.map((wallet) => {
          const Icon = getCategoryIcon(wallet.category.slug);
          const balance = wallet.balance ?? 0;
          const percent = wallet.progressPercent ?? 0;

          return (
            <div
              key={wallet.id}
              className="walletsTab__card"
              style={{
                backgroundColor: `color-mix(in srgb, ${wallet.accentHex} 15%, white)`,
              }}
            >
              <div className="walletsTab__head">
                <div
                  className="walletsTab__icon"
                  style={{ backgroundColor: wallet.accentHex }}
                >
                  <Icon size={20} color="#fff" />
                </div>

                <div className="walletsTab__name">
                  <h4>{wallet.name}</h4>
                  <p>{wallet.category.name}</p>
                </div>

                <strong>{formatCurrency(balance)}</strong>
              </div>

              {wallet.targetAmount > 0 && (
                <div>
                  <p className="walletsTab__target">
                    Target: {formatCurrency(wallet.targetAmount)}
                    <span>{percent}%</span>
                  </p>
                  <div className="walletsTab__bar">
                    <div
                      style={{
                        width: `${percent}%`,
                        backgroundColor: wallet.accentHex,
                      }}
                    />
                  </div>
                </div>
              )}
              <div className="walletsTab__footer">
                <span>Created: {formatDate(wallet.createdAt)}</span>
                <Link
                  className="walletsTab__view"
                  to={`/destinations/wallets/${wallet.id}`}
                >
                  View wallet &rarr;
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
