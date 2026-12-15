import { useState, useEffect } from "react";
import KycStepper from "./_partials/KYCSteppper/KYCStepper";
import ProfileBasics from "./_partials/ProfileBasics/ProfileBasics";
import IdentityVerification from "./_partials/IdentityVerification/IdentityVerification";
import BiometricLiveness from "./_partials/BiometricLiveness/BiometricLiveness";
// import IdentityVerificationOTP from "./_partials/IdentityVerificationCode/IdentityVerificationOTP";
import { getKycStatus } from "../../service/kycApi";
import { useNavigate } from "react-router-dom";

function KYC() {
  const [step, setStep] = useState(0);
  const [statusLoading, setStatusLoading] = useState(true);
  const [idMethod, setIdMethod] = useState("bvn");

  const navigate = useNavigate();

  {
    /*Backend currentStep determines where the user resumes instead of starting at the first step(profile basics) every time the user resumes.*/
  }
  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await getKycStatus();

        const stepMap = {
          profile: 0,
          identity: 1,
          liveness: 2,
        };

        setStep(stepMap[response.data.currentStep] ?? 0);
      } catch (error) {
        console.log("KYC Status Error:", error.response?.data);
      } finally {
        setStatusLoading(false);
      }
    };

    fetchStatus();
  }, []);

  return (
    <div className="flex min-h-[calc(100vh-64px)] flex-col bg-[var(--color-bg-soft)] px-4 py-4 md:h-[calc(100vh-64px)] md:px-6 md:py-6">
      {/* Page heading */}
      <div className="mb-6 border-b md:mb-6 border-[var(--color-border-soft)]">
        <h1 className="text-xl font-semibold text-[var(--color-text)]">
          Complete KYC
        </h1>

        {/* Breadcrumb */}
        <p className="mt-1 text-sm md:text-[16px]">
          <span className="text-[var(--color-primary)]">Dashboard</span>
          <span className="mx-2 text-[var(--color-muted)]">/</span>
          <span className="text-[var(--color-muted)]">Onboarding</span>
        </p>
      </div>

      <div className="kyc__panel mx-auto flex w-full flex-1 min-h-0">
        {/* KYC panel */}
        <div className="flex flex-1 min-h-0 flex-col gap-1 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-bg-soft)] md:flex-row">
          <aside className="flex w-full justify-center rounded-lg bg-gradient-to-b from-blue-100 to-[var(--color-white)]  md:w-1/3">
            <KycStepper step={step} />
          </aside>

          <main className="flex min-h-0 flex-1 p-2 md:p-0">
            {statusLoading ? (
              <p>Loading your KYC status...</p>
            ) : (
              <>
                {step === 0 && <ProfileBasics onContinue={() => setStep(1)} />}
                {step === 1 && (
                  <IdentityVerification
                    idMethod={idMethod}
                    setIdMethod={setIdMethod}
                    onPrevious={() => setStep(0)}
                    onContinue={() => setStep(2)}
                  />
                )}
                {step === 2 && (
                  <BiometricLiveness
                    onPrevious={() => setStep(1)}
                    onContinue={() =>
                      navigate("/dashboard", {
                        state: { openSetup: true },
                      })
                    }
                  />
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default KYC;
