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
// import { simulateSalaryCredit } from "../../service/salaryAccountApi";

export default function Dashboard() {
  const [showSetup, setShowSetup] = useState(false);
  const [onboarding, setOnboarding] = useState(null);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [triggerRefresh, setTriggerRefresh] = useState(0);

  const location = useLocation();
  const navigate = useNavigate();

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
      setShowSetup(true);
      fetchProgress();

      navigate("/dashboard", {
        replace: true,
        state: null,
      });
    }
  }, [location.state, navigate]);

  // const handleSalarySimulation = async () => {
  //   try {
  //     const response = await simulateSalaryCredit({
  //       amount: 85000000,
  //       senderName: "Acme Ltd",
  //       narration: "November salary",
  //     });

  //     console.log("Salary simulation:", response.data);

  //     setTriggerRefresh((prev) => prev + 1);
  //   } catch (error) {
  //     console.error("Salary simulation error:", error.response?.data || error);
  //   }
  // };

  return (
    <div className="dashboard">
      <HeroBanner onCreateWallet={() => setShowSetup(true)} />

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
            onCreateWallet={() => setShowSetup(true)}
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
            onStartSetup={() => setShowSetup(true)}
          />
        )}
      </div>
      {showSetup && (
        <Setup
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
