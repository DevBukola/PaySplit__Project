import "./OnboardingBanner.css";

export default function OnboardingBanner({ onClick }) {
  return (
    <div className="onboardingBanner">
      <div>
        <p className="onboardingBanner__title"><span className="text-[var(--color-primary)]">Complete</span> Onboarding</p>
        <p className="onboardingBanner__text">
          Verify your account to unlock splitting and get a dedicated account number
        </p>
      </div>
      <button type="button" className="onboardingBanner__button" onClick={onClick}>
        Complete Onboarding →
      </button>
    </div>
  );
}
