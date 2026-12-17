import { useState, useEffect } from "react";
import HeroBanner from "./_partials/HeroBanner/HeroBanner";
import OnboardingBanner from "./_partials/OnboardingBanner/OnboardingBanner";
import OnboardingPopup from "./_partials/OnboardingPopup/OnboardingPopup";
import "./Dashboard.css";
import WalletsList from "./_partials/WalletsList/WalletsList";
import BalanceSummary from "./_partials/BalanceSummary/BalanceSummary";
import CashFlowCard from "../../components/CashFlowCard/CashFlowCard";
import SalaryPartition from "./_partials/SalaryPartition/SalaryPartition";
import RecentActivity from "./_partials/RecentActivity/RecentActivity";
import Setup from "../Setup/Setup";
import { getSetupProgress } from "../../service/setupApi";
import { useLocation, useNavigate } from "react-router-dom";
import BeneficiariesList from "./_partials/BeneficiariesList/BeneficiariesList";
import { simulateSalaryCredit } from "../../service/salaryAccountApi";
import { runSplit } from "../../service/splitRuleApi";
import { exportTransactions } from "../../service/transactionApi";

export default function Dashboard() {
  const [showSetup, setShowSetup] = useState(false);
  const [onboarding, setOnboarding] = useState(null);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [triggerRefresh, setTriggerRefresh] = useState(0);
  const [message, setMessage] = useState("");
  const [setupStart, setSetupStart] = useState(0);

  const location = useLocation();
  const navigate = useNavigate();

  const openSetup = (step) => {
    setSetupStart(step);
    setShowSetup(true);
  };

  const handleExport = async () => {
    try {
      const response = await exportTransactions();
      const url = URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.download = "paysplit-statement.csv";
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      setMessage("Unable to export statement.");
    }
  };

  const handleRunNow = async () => {
    try {
      await runSplit();
      setMessage("Split started. Check Recent Activity for the result.");
      setTriggerRefresh((prev) => prev + 1);
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to run split.");
    }
  };

  const handleSimulate = async () => {
    try {
      await simulateSalaryCredit({
        amount: 25000000,
        senderName: "Acme Ltd",
        narration: "Test salary",
      });
      setMessage("Test salary sent.");
      setTriggerRefresh((prev) => prev + 1);
    } catch (error) {
      setMessage(error.response?.data?.message || "Simulation failed.");
    }
  };

  const fetchProgress = async () => {
    try {
      const response = await getSetupProgress();
      setOnboarding(response.data.onboarding);
    } catch (error) {
      console.error(
        "Onboarding progress error:",
        error.response?.data || error,
      );
    }
  };

  useEffect(() => {
    fetchProgress();
  }, []);

  useEffect(() => {
    if (location.state?.openSetup) {
      // setShowSetup(true);
      openSetup(0);
      fetchProgress();

      navigate("/dashboard", {
        replace: true,
        state: null,
      });
    }
  }, [location.state, navigate]);

  return (
    <div className="dashboard">
      <HeroBanner
        onCreateWallet={() => openSetup(1)}
        onExport={handleExport}
        onRunNow={handleRunNow}
      />
      {message && <p className="dashboard__message">{message}</p>}
      {import.meta.env.DEV && (
        <button className="simulate__btn" type="button" onClick={handleSimulate}>
          Simulate Salary Credit
        </button>
      )}

      <div className="dashboard__body">
        {/* only show the banner while onboarding is not finished */}
        {onboarding &&
          (!onboarding.progress.kycCompleted ||
            !onboarding.progress.setupCompleted) && (
            <OnboardingBanner onClick={() => setShowOnboarding(true)} />
          )}
      </div>

      {/* <button type="button" onClick={handleSalarySimulation}>
        Simulate Salary Credit
      </button> */}
      <BalanceSummary triggerRefresh={triggerRefresh} />

      <div className="dashboard__row-wrapper">
        <div className="dashboard__row">
          <CashFlowCard triggerRefresh={triggerRefresh} />
          <SalaryPartition triggerRefresh={triggerRefresh} />
        </div>

        <div className="dashboard__row">
          <RecentActivity triggerRefresh={triggerRefresh} />
          <WalletsList
            triggerRefresh={triggerRefresh}
            onWalletChange={() => setTriggerRefresh((prev) => prev + 1)}
            onCreateWallet={() => openSetup(1)}
          />
        </div>
        <div className="dashboard__row">
          <BeneficiariesList
            triggerRefresh={triggerRefresh}
            onBeneficiaryChange={() => setTriggerRefresh((prev) => prev + 1)}
          />
        </div>
        {showOnboarding && onboarding && (
          <OnboardingPopup
            progress={onboarding.progress}
            onClose={() => setShowOnboarding(false)}
            onStartSetup={() => openSetup(0)}
          />
        )}
      </div>
      {showSetup && (
        <Setup
          startStep={setupStart}
          onClose={() => {
            setShowSetup(false);
            fetchProgress();
            setTriggerRefresh((prev) => prev + 1);
          }}
        />
      )}
    </div>
  );
}
