import { useState } from "react";
import KycStepper from "./_partials/KYCSteppper/KYCStepper";
import ProfileBasics from "./_partials/ProfileBasics/ProfileBasics";

function KYC() {
  const [step, setStep] = useState(0);

  return (
    <div className="flex h-[calc(100vh-64px)] flex-col bg-[var(--color-bg-soft)] px-6 py-6">
      {/* Page heading */}
      <div className="mb-6 border-b border-[var(--color-border-soft)]">
        <h1 className="text-xl font-semibold text-[var(--color-text)]">
          Complete KYC
        </h1>

        {/* Breadcrumb */}
        <p className="mt-1 text-[16px]">
          <span className="text-[var(--color-primary)]">Dashboard</span>
          <span className="mx-2 text-[var(--color-muted)]">/</span>
          <span className="text-[var(--color-muted)]">Onboarding</span>
        </p>
      </div>

      <div className="kyc__panel mx-auto flex w-full flex-1 min-h-0">
        {/* KYC panel */}
        <div className="flex flex-1 min-h-0 gap-1 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-bg-soft)]">
          <aside className="flex w-1/3 justify-center rounded-lg bg-gradient-to-b from-blue-100 to-[var(--color-white)]">
            <KycStepper step={step} />
          </aside>

          <main className="flex min-h-0 flex-1">
           {step === 0 && <ProfileBasics />}
          </main>
        </div>
      </div>
    </div>
  );
}

export default KYC;
