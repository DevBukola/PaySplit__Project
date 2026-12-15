import "./Welcome.css";
import ReusableBtn from "../../../components/ReusableBtn/ReusableBtn";
import CustomModal from "../../../components/CustomModal/CustomModal";

function Welcome({ firstName, onGoToDashboard, onContinueToKyc }) {
  /* the round blue circle with the tick inside and the light rays behind it,
    I used aria-hidden because it is only decoration, a screen reader should skip it. */
  const checkIcon = (
    <div className="welcome__rays" aria-hidden="true">
      <div className="welcome__circle">✓</div>
    </div>
  );

  return (
    <CustomModal
      wide
      icon={checkIcon}
      title={firstName ? `Welcome to PaySplit, ${firstName}` : "Welcome to PaySplit"}
      subtitle="Your account and security credentials are confirmed. Let's personalise your profile and set up your salary partitions in under 3 minutes."
    >
      {/* the two step cards, they only tell the user what is coming next */}
      <div className="welcome__steps">
        <div className="welcome__step">
          <span className="welcome__badge">★ Step 1</span>
          <h3 className="welcome__stepTitle">Profile &amp; Identity Verification</h3>
          <p className="welcome__stepText">Biometric liveness</p>
        </div>

        <div className="welcome__step">
          <span className="welcome__badge">★ Step 2</span>
          <h3 className="welcome__stepTitle">Setup Checklist</h3>
          <p className="welcome__stepText">Income, vaults &amp; rules</p>
        </div>
      </div>

      <div className="welcome__actions">
        <ReusableBtn type="button" btnStyle={`goToDashboard`} onClick={onGoToDashboard}>
          Go to Dashboard
        </ReusableBtn>
        <ReusableBtn type="button" onClick={onContinueToKyc}>
          Continue to KYC
        </ReusableBtn>
      </div>
    </CustomModal>
  );
}

export default Welcome;
