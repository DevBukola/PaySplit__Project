import "./Setup.css";
import { useState } from "react";
import Stepper from "./_partials/Stepper/Stepper";
import IncomeStep from "./_partials/IncomeStep/IncomeStep";
import WalletStep from "./_partials/WalletStep/WalletStep";
import RecipientStep from "./_partials/RecepientStep/RecipientStep";
import RuleStep from "./_partials/RuleStep/RuleStep";

const steps = [
  { label: "Income", sub: "Salary Info" },
  // { label: "Link Account", sub: "Payroll Source" },
  { label: "Wallets", sub: "Savings Pocket" },
  { label: "Recipients", sub: "Beneficiary" },
  { label: "Rules", sub: "Split Strategy" },
];

function Setup({ onClose }) {
  const [currentStep, setCurrentStep] = useState(0);

 const goToNext = () => {
   setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
 };

  // Moves back one step
  const goBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const finishSetup = () => {
    // console.log("Setup complete");
    onClose();
  };

  return (
    <div className="setup__overlay">
      <div className="setup__modal">
        <div className="setup__header">
          <h2>Configure your Salary Partitions</h2>
          {/* <p>Complete 4 steps to activate automated payroll distribution.</p> */}
          <p>
            Set up your salary details and configure your preferred destinations
            and split rules.
          </p>
          <Stepper steps={steps} currentStep={currentStep} />
        </div>

        {currentStep === 0 && <IncomeStep onNext={goToNext} />}
        {currentStep === 1 && (
          <WalletStep onNext={goToNext} onBack={goBack} onSkip={goToNext} />
        )}
        {currentStep === 2 && (
          <RecipientStep onNext={goToNext} onBack={goBack} onSkip={goToNext} />
        )}
        {currentStep === 3 && (
          <RuleStep onNext={finishSetup} onBack={goBack} onSkip={finishSetup} />
        )}

        {/* for the remaining steps when I build them.*/}
        {/* {currentStep > 2 && (
          <>
            <div className="setup__body">
              <p>Step {currentStep + 1} goes here</p>
            </div>

            <div className="setup__footer">
              <button type="button" onClick={goBack}>
                Back
              </button>
              <button
                type="button"
                disabled={currentStep === steps.length - 1}
                onClick={goToNext}
              >
                Next
              </button>
            </div>
          </>
        )} */}
      </div>
    </div>
  );
}

export default Setup;
