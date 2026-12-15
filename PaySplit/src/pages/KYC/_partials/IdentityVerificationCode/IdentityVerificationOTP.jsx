import { useState, useRef } from "react";
import ReusableBtn from "../../../../components/ReusableBtn/ReusableBtn";
import "./IdentityVerificationOTP.css";

function IdentityVerificationOTP({ idMethod, onPrevious, onContinue }) {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const inputRefs = useRef([]);

  function handleCodeChange(idx, value) {
    const digit = value.replace(/\D/g, "");
    const newCode = [...code];
    newCode[idx] = digit;
    setCode(newCode);

    if (digit && idx < 5) inputRefs.current[idx + 1].focus();
    if (!digit && idx > 0) inputRefs.current[idx - 1].focus();
  }

  function handleSubmit() {
    setError("");

    if (code.join("").length !== 6) {
      setError("Please enter the complete 6-digit code.");
      return;
    }

    setLoading(true);

    // Temporary until I connect the API.
    onContinue();
  }

  return (
    <div className="otp__div">
      <div className="otp__top-bar">
        <button type="button" className="top__bar-btn" onClick={onPrevious}>
          &#8249;&nbsp; Previous
        </button>
      </div>

      <div className="otp__content">
        <h2>Verify {idMethod?.toUpperCase()}</h2>

        <p>We've sent a verification code to your registered phone number.</p>

        <div className="otp__inputs">
          {code.map((digit, idx) => (
            <input
              key={idx}
              type="text"
              inputMode="numeric"
              maxLength="1"
              aria-label={`Digit ${idx + 1}`}
              value={digit}
              onChange={(e) => handleCodeChange(idx, e.target.value)}
              ref={(element) => (inputRefs.current[idx] = element)}
            />
          ))}
        </div>

        {error && (
          <p className="otp__error" role="alert">
            {error}
          </p>
        )}

        <div className="otp__actions">
          <ReusableBtn type="button" onClick={handleSubmit}>
            {loading ? "Please wait..." : "Verify"}
          </ReusableBtn>
        </div>

        <p className="otp__text">
          Didn't get a code?{" "}
          <button type="button" className="otp__link">
            Click to resend
          </button>
        </p>
      </div>
    </div>
  );
}

export default IdentityVerificationOTP;
