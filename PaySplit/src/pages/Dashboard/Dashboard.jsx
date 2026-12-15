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

export default function Dashboard() {
  const [showSetup, setShowSetup] = useState(false);
  const [onboarding, setOnboarding] = useState(null);
  const [showOnboarding, setShowOnboarding] = useState(false);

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

      <BalanceSummary />

      <div className="dashboard__row-wrapper">
        <div className="dashboard__row">
          <CashFlowCard />
          <SalaryPartition />
        </div>

        <div className="dashboard__row">
          <RecentActivity />
          <WalletsList />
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
          }}
        />
      )}
    </div>
  );
}
