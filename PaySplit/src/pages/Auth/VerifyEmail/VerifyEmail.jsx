import { useState, useRef } from "react";
import "./VerifyEmail.css";
import CustomModal from "../../../components/CustomModal/CustomModal";
import { verifyEmail } from "../../../service/authApi";
import ReusableBtn from "../../../components/ReusableBtn/ReusableBtn";

function VerifyEmail({ email, onClose, onVerificationSuccess }) {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] =
    useState(false); /* loading tells when API request is running. */
  const [error, setError] =
    useState(""); /* error holds any error message returned by the backend */
  const inputRefs = useRef([]);
  // const [info, setInfo] = useState("");

  function handleCodeChange(idx, value) {
    const digit = value.replace(/\D/g, "");
    const newCode = [...code];
    newCode[idx] = digit;
    setCode(newCode);

    if (digit && idx < 5) inputRefs.current[idx + 1].focus();
    if (!digit && idx > 0) inputRefs.current[idx - 1].focus();
  }

  async function handleSubmit() {
    // setInfo("");
    setError("");

    try {
      setLoading(true);
      const response = await verifyEmail({ email, code: code.join("") });
      // console.log(response.data);
      console.log("Setup token received:", response.data.setupToken);
      onVerificationSuccess(response.data.setupToken);
    } catch (error) {
      const msg = error.response?.data?.message;

      if (Array.isArray(msg)) {
        setError(msg[0].charAt(0).toUpperCase() + msg[0].slice(1));
      } else {
        const message = msg || "Email verification failed.";
        setError(message.charAt(0).toUpperCase() + message.slice(1));
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <CustomModal
      title="Please check your email"
      subtitle={`We've sent a code to ${email}`}
      onClose={onClose}
    >
      <div className="verifyEmail__inputs">
        {code.map((digit, idx) => (
          <input
            key={idx}
            className="verifyEmail__input"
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
        <p className="verifyEmail__error" role="alert">
          {error}
        </p>
      )}

      {/* {info && (
        <p className="verifyEmail__text" role="status">
          {info}
        </p>
      )} */}

      <div className="cta__actions">
        <ReusableBtn type="button" onClick={handleSubmit}>
          {loading ? "Please wait..." : "Verify Email"}
        </ReusableBtn>
      </div>

      <p className="verifyEmail__text">
        Didn't get a code?{" "}
        <button type="button" className="verifyEmail__link">
          Click to resend
        </button>
      </p>
    </CustomModal>
  );
}

export default VerifyEmail;
