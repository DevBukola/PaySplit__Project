import { useState, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";
import StatCard from "../../../../components/CardStat/CardStat";
import StatusPill from "../../../../components/StatusPill/StatusPill";
import "./BalanceSummary.css";
import { formatCurrency } from "../../../../utils/formatCurrency";
import CustomModal from "../../../../components/CustomModal/CustomModal";
import { getDashboardSummary } from "../../../../service/dashboardApi";

export default function BalanceSummary({ triggerRefresh }) {
  const [showBalance, setShowBalance] = useState(true);
  const [showAccountDetails, setShowAccountDetails] = useState(false);
  const [dashboardSummary, setDashboardSummary] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchDashboardSummary = async () => {
      try {
        const response = await getDashboardSummary();

        const summary = response.data;

        console.log("Salary balance:", summary.salaryAccount?.balance);

        setDashboardSummary(summary);
      } catch (error) {
        console.error("Dashboard data error:", error.response?.data || error);
        setError("Unable to load your balance.");
      }
    };

    fetchDashboardSummary();
  }, [triggerRefresh]);

  const copyNumber = () => {
    navigator.clipboard.writeText(
      dashboardSummary?.salaryAccount?.accountNumber || "",
    );
    setCopied(true);
  };

  return (
    <section className="balanceSummary">
      <div className="balanceSummary__balance">
        <p className="balanceSummary__label">Salary Account Balance</p>
        <div className="balanceSummary__amount">
          <strong>
            {showBalance
              ? formatCurrency(dashboardSummary?.salaryAccount?.balance ?? 0)
              : "₦ ••••••"}
          </strong>
          <button
            type="button"
            className="balanceSummary__eye"
            onClick={() => setShowBalance(!showBalance)}
            aria-label={showBalance ? "Hide balance" : "Show balance"}
          >
            {showBalance ? (
              <Eye size={20} />
            ) : (
              <EyeOff size={20} className="showIcon" />
            )}
          </button>
        </div>
        {dashboardSummary?.salaryAccount?.maskedAccountNumber ||
          "Account not issued"}{" "}
        {dashboardSummary?.salaryAccount?.accountName || ""}
        {error && <p>{error}</p>}
        <button
          type="button"
          className="balanceSummary__details"
          onClick={() => setShowAccountDetails(true)}
        >
          Click to view account details
        </button>
      </div>

      <StatCard
        title="Split Allocation"
        value={
          dashboardSummary
            ? formatCurrency(dashboardSummary.splitAllocation.amount)
            : "Loading..."
        }
      >
        {dashboardSummary?.splitAllocation.activeRules > 0
          ? `${dashboardSummary.splitAllocation.activeRules} active rules`
          : "No set rule"}
      </StatCard>

      <StatCard
        title="Total in Wallets"
        value={
          dashboardSummary
            ? formatCurrency(dashboardSummary.wallets.total)
            : "Loading..."
        }
      >
        <div className="status-div">
          Active wallets
          <StatusPill>
            {dashboardSummary?.wallets.activeCount > 0
              ? `${dashboardSummary.wallets.activeCount} wallets`
              : "No wallets"}
          </StatusPill>
        </div>
      </StatCard>

      <StatCard
        title="Expected Next Split Run"
        value={
          dashboardSummary?.nextSplitRun?.date
            ? new Date(dashboardSummary.nextSplitRun.date).toLocaleDateString(
                "en-NG",
                {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                },
              )
            : "Not scheduled"
        }
      >
        <div className="status-div">
          Fund Status:
          <StatusPill type="grey">
            {dashboardSummary?.nextSplitRun?.fundStatus || "Unknown"}
          </StatusPill>
        </div>
      </StatCard>
      {showAccountDetails && (
        <CustomModal
          title="Salary Account Details"
          subtitle="Your PaySplit salary account information"
          onClose={() => {
            setShowAccountDetails(false);
            setCopied(false);
          }}
        >
          <p>
            Account Name:{" "}
            {dashboardSummary?.salaryAccount?.accountName || "Not available"}
          </p>
          <p>
            Bank Name:{" "}
            {dashboardSummary?.salaryAccount?.bankName || "Not issued"}
          </p>
          <p>
            Account Number:{" "}
            {dashboardSummary?.salaryAccount?.accountNumber || "Not issued"}
          </p>
          <p>
            Account Status:{" "}
            {dashboardSummary?.salaryAccount?.status || "Unknown"}
          </p>
          <button type="button" onClick={copyNumber}>
            {copied ? "Copied" : "Copy account number"}
          </button>
        </CustomModal>
      )}
    </section>
  );
}
