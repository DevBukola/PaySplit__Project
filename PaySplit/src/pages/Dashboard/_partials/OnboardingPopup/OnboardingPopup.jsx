import CustomModal from "../../../../components/CustomModal/CustomModal";
import ProgressRing from "../../../../components/ProgressRing/ProgressRing";
import StatusPill from "../../../../components/StatusPill/StatusPill";
import "./OnboardingPopup.css";
import { useNavigate } from "react-router-dom";

export default function OnboardingPopup({ progress, onClose, onStartSetup }) {
  const navigate = useNavigate();
  const handleStart = (stepName) => {
    onClose();

    if (stepName === "Complete KYC") {
      navigate("/kyc");
    }

    if (stepName === "Setup Checklist") {
      onStartSetup();
    }
  };

  const steps = [
    {
      name: "Signup Account",
      text: "Create your Paysplit account",
      done: progress.signupCompleted,
    },
    {
      name: "Complete KYC",
      text: "Verify using a government-issued ID",
      done: progress.kycCompleted,
    },
    {
      name: "Setup Checklist",
      text: "Add salary source and set your first rule.",
      done: progress.setupCompleted,
    },
  ];

  return (
    <CustomModal
      title="Complete your account setup"
      subtitle="Verify your account to upgrade to Tier 2. Unlock splitting and get a dedicated account number"
      onClose={onClose}
    >
      <div className="onboardingPopup__ring">
        <ProgressRing percent={progress.percent} size={110}>
          <strong>{progress.percent}%</strong>
        </ProgressRing>
      </div>

      <ul className="onboardingPopup__list">
        {steps.map((step) => (
          <li key={step.name} className="onboardingPopup__item">
            <div>
              <p className="onboardingPopup__name">{step.name}</p>
              <p className="onboardingPopup__text">{step.text}</p>
            </div>

            {step.done ? (
              <StatusPill type="green">Done</StatusPill>
            ) : (
              // <button type="button" className="onboardingPopup__start">
              //   Start
              // </button>
              <button
                type="button"
                className="onboardingPopup__start"
                onClick={() => handleStart(step.name)}
              >
                Start
              </button>
            )}
          </li>
        ))}
      </ul>
    </CustomModal>
  );
}
