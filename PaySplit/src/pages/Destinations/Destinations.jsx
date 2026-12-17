import { useState } from "react";
import WalletsTab from "./_partials/WalletsTab/WalletsTab";
import CreateWalletModal from "./_partials/CreateWalletModal/CreateWalletModal";
import "./Destinations.css";
import BeneficiariesTab from "./_partials/BeneficiariesTab/BeneficiariesTab";

export default function Destinations() {
  const [tab, setTab] = useState("wallets");
  const [showCreate, setShowCreate] = useState(false);
  const [refresh, setRefresh] = useState(0);

  return (
    <div className="destinations">
      <h1>Destinations</h1>

      <div className="destinations__bar">
        <div className="destinations__tabs">
          <button
            type="button"
            className={tab === "wallets" ? "active" : ""}
            onClick={() => setTab("wallets")}
          >
            Wallets
          </button>
          <button
            type="button"
            className={tab === "beneficiaries" ? "active" : ""}
            onClick={() => setTab("beneficiaries")}
          >
            Beneficiary
          </button>
        </div>

        {tab === "wallets" && (
          <button
            type="button"
            className="destinations__create"
            onClick={() => setShowCreate(true)}
          >
            + Create Wallet
          </button>
        )}
      </div>

      {tab === "wallets" && <WalletsTab refresh={refresh} />}
      {tab === "beneficiaries" && <BeneficiariesTab />}

      {showCreate && (
        <CreateWalletModal
          onClose={() => setShowCreate(false)}
          onCreated={() => {
            setShowCreate(false);
            setRefresh((prev) => prev + 1);
          }}
        />
      )}
    </div>
  );
}
