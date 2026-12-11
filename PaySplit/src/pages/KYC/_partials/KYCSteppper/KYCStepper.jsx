import kycLogo from "../../../../assets/kyc-img.svg";

// my three KYC steps
const steps = ["Profile Basics", "Identity Verification", "Biometric Liveness"];

function KycStepper({ step }) {
  return (
    <div className="kycStepper flex h-full w-full flex-col items-center gap-6 overflow-y-auto p-6 text-center">
      <div>
        <img src={kycLogo} alt="" />
      </div>

      {steps.map((label, index) => {
        { /* grey is not reached, dark is done, blue is where I am now. */}
        let circle = "bg-[var(--color-border)] text-[var(--color-muted)]";
        if (index < step) circle = "bg-[var(--color-text)] text-white";
        if (index === step) circle = "bg-[var(--color-primary)] text-white";

        return (
          <div
            key={label}
            className="kycStepper__item flex flex-col items-center gap-3"
          >
            <div
              className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold ${circle}`}
            >
              ✔
            </div>
            <p
              className={`text-sm font-medium ${index === step ? "text-[var(--color-primary)]" : "text-[var(--color-muted)]"}`}
            >
              {label}
            </p>
          </div>
        );
      })}

      <p className="kycStepper__note mt-auto pt-10 text-xs leading-5 text-[var(--color-text-soft)]">
        We'll use this information for verification and messages about your
        account.
      </p>
    </div>
  );
}

export default KycStepper;
