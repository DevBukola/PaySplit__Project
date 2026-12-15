import kycLogo from "../../../../assets/kyc-img.svg";

// my three KYC steps
const steps = ["Profile Basics", "Identity Verification", "Biometric Liveness"];

function KycStepper({ step }) {
  return (
    <div className="kycStepper flex w-full flex-col items-center gap-3 overflow-y-auto p-4 text-center md:h-full md:gap-6 md:p-6">
      <div className="hidden md:block">
        <img src={kycLogo} alt="" />
      </div>

      <div className="flex w-full flex-row justify-between gap-2 md:flex-col md:items-center md:gap-6">
        {steps.map((label, index) => {
          {
            /* grey is not reached, dark is done, blue is where I am now. */
          }
          let circle = "bg-[var(--color-border)] text-[var(--color-muted)]";
          if (index < step) circle = "bg-[var(--color-text)] text-white";
          if (index === step) circle = "bg-[var(--color-primary)] text-white";

          return (
            <div
              key={label}
              className="kycStepper__item flex flex-1 flex-col items-center gap-2 md:flex-none md:gap-3"
            >
              <div
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold ${circle}`}
              >
                ✔
              </div>
              <p
                className={`text-xs font-medium md:text-sm ${index === step ? "text-[var(--color-primary)]" : "text-[var(--color-muted)]"}`}
              >
                {label}
              </p>
            </div>
          );
        })}
      </div>

      <p className="kycStepper__note hidden md:block mt-auto pt-10 text-xs leading-5 text-[var(--color-text-soft)]">
        We'll use this information for verification and messages about your
        account.
      </p>
    </div>
  );
}

export default KycStepper;
