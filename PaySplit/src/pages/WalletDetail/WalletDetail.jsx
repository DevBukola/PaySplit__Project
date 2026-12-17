import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getWalletById } from "../../service/walletApi";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatDate } from "../../utils/formatDate";
import WalletHistory from "./_partials/WalletHistory/WalletHistory";
import CreateWalletModal from "../Destinations/_partials/CreateWalletModal/CreateWalletModal";
import MoveFundsModal from "./_partials/MoveFundsModal/MoveFundsModal";
import ReconfigureRuleModal from "../../components/ReconfigureRuleModal/ReconfigureRuleModal";
import "./WalletDetail.css";
import { PencilLine, RefreshCcw, PanelLeftOpen } from "lucide-react";

export default function WalletDetail() {
  const { id } = useParams();
  const [wallet, setWallet] = useState(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState(null);
  const [showEdit, setShowEdit] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [showMove, setShowMove] = useState(false);
  const [showRule, setShowRule] = useState(false);

  useEffect(() => {
    getWalletById(id)
      .then((response) => setWallet(response.data))
      .catch(() => setError("Unable to load this wallet."));
  }, [id, refresh]);

  if (error) return <p>{error}</p>;
  if (!wallet) return <p>Loading wallet...</p>;

  const stats = wallet.stats || {};
  const rule = wallet.linkedRule;

  return (
    <div className="walletDetail">
      <h1>Destinations</h1>
      <p className="walletDetail__crumbs">
        <Link to="/dashboard">Dashboard</Link> /{" "}
        <Link to="/destinations">Destinations</Link> / {wallet.name}
      </p>

      <div className="walletDetail__header">
        <Link to="/destinations" className="walletDetail__back">
          &larr; {wallet.name}
        </Link>

        <div className="walletDetail__actions">
          <button
            type="button"
            className="walletDetail__edit"
            onClick={() => setShowEdit(true)}
          >
            <PencilLine size={12} style={{ marginRight: "8px" }} />
            Edit Wallet
          </button>
          <button
            type="button"
            className="walletDetail__move"
            disabled={(stats.availableBalance ?? 0) === 0}
            onClick={() => setShowMove(true)}
          >
            <PanelLeftOpen style={{ marginRight: "8px" }} />
            Move
          </button>
        </div>
      </div>

      <div className="walletDetail__stats">
        <div className="walletDetail__stat">
          <p>Available Balance</p>
          <h2>{formatCurrency(stats.availableBalance ?? 0)}</h2>
          <small>Available in wallet</small>
        </div>

        <div className="walletDetail__stat">
          <p>Total Allocated</p>
          <h2>{formatCurrency(stats.totalAllocated ?? 0)}</h2>
          <small>Cumulative salary split</small>
        </div>

        <div className="walletDetail__stat">
          <p>Total Moved back</p>
          <h2>{formatCurrency(stats.totalMovedBack ?? 0)}</h2>
          <small>Transferred to main salary</small>
        </div>

        <div className="walletDetail__stat">
          <p>Goal Progress Target</p>
          {wallet.targetAmount > 0 ? (
            <>
              <small>
                Target: {formatCurrency(wallet.targetAmount)}
                <span className="walletDetail__percent">
                  {wallet.progressPercent}%
                </span>
              </small>
              <div className="walletDetail__bar">
                <div
                  style={{
                    width: `${wallet.progressPercent}%`,
                    backgroundColor: wallet.accentHex,
                  }}
                />
              </div>
            </>
          ) : (
            <small>No target set</small>
          )}
        </div>
      </div>

      <h3>Linked Rule</h3>
      <div className="walletDetail__rule">
        {rule ? (
          <>
            <div>
              <small>Allocation Method / Value</small>
              <h2>{rule.displayValue}</h2>
            </div>
            <div className="walletDetail__ruleRight">
              <small>Last Modified: {formatDate(rule.updatedAt)}</small>
              <button
                type="button"
                className="walletDetail__edit walletDetail__reconfigure"
                onClick={() => setShowRule(true)}
              >
                <RefreshCcw size={12} style={{ marginRight: "8px" }} />
                Reconfigure Rule
              </button>
            </div>
          </>
        ) : (
          <p>No rule is linked to this wallet yet.</p>
        )}
      </div>
      <WalletHistory walletId={id} refresh={refresh} />
      {showEdit && (
        <CreateWalletModal
          wallet={wallet}
          onClose={() => setShowEdit(false)}
          onCreated={() => {
            setShowEdit(false);
            setRefresh((prev) => prev + 1);
          }}
        />
      )}
      {showMove && (
        <MoveFundsModal
          wallet={wallet}
          onClose={() => setShowMove(false)}
          onMoved={() => {
            setShowMove(false);
            setRefresh((prev) => prev + 1);
          }}
        />
      )}
      {showRule && rule && (
        <ReconfigureRuleModal
          rule={rule}
          onClose={() => setShowRule(false)}
          onSaved={() => {
            setShowRule(false);
            setRefresh((prev) => prev + 1);
          }}
        />
      )}
    </div>
  );
}
