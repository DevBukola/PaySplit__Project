import Card from "../../../../components/Card/Card";
import EmptyState from "../../../../components/EmptyState/EmptyState";
import { useEffect, useState } from "react";
import { getWallets } from "../../../../service/walletApi";
import { formatCurrency } from "../../../../utils/formatCurrency";
import { getCategoryIcon } from "../../../../utils/categoryIcons";
import "./WalletsList.css";

export default function WalletsList() {
  const [wallets, setWallets] = useState([]);
  const [loading, setLoading] = useState(true);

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
  }, []);

  return (
    <Card title="Wallets" className="wallets-div">
      {loading ? (
        <p>Loading wallets...</p>
      ) : wallets.length === 0 ? (
        <EmptyState
          title="No wallet yet"
          text="You have no wallet to display yet. Create a wallet"
        >
          <button type="button" className="walletsList__button">
            Create Wallet
          </button>
        </EmptyState>
      ) : (
        <div className="walletsList__items">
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
                <p>{formatCurrency(wallet.targetAmount)}</p>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
