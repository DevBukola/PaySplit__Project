import { useState } from "react";
import CustomInput from "../../../components/CustomInput/CustomInput";
import CustomModal from "../../../components/CustomModal/CustomModal";
import "./SetPassword.css";
import { createPassword } from "../../../service/authApi";
import ReusableBtn from "../../../components/ReusableBtn/ReusableBtn";

function SetPassword({ setupToken, onSetPasswordSuccess, onClose }) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  async function handleSubmit(e) {
    console.log("Setup token received in SetPassword:", setupToken);
    e.preventDefault();

    if (password !== confirmPassword) {
      setApiError("Passwords do not match."); //this check is done because there is no need to send a request to the backend if the passwords do not match.
      return;
    }

    setLoading(true);
    setApiError("");

    try {
      const response = await createPassword({
        password,
        confirmPassword,
        setupToken,
      });
      // console.log(response.data);
      onSetPasswordSuccess(response.data);
    } catch (error) {
      setApiError(error.response?.data?.message || "Unable to set password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <CustomModal
      title="Create a password"
      subtitle="Choose a strong password for your account"
      onClose={onClose}
    >
      <form className="setPassword__form" onSubmit={handleSubmit}>
        <CustomInput
          label="Password"
          id="password"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <CustomInput
          label="Confirm Password"
          id="confirmPassword"
          placeholder="Enter password again"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        {apiError && (
          <p className="setPassword__error" role="alert">
            {apiError}
          </p>
        )}

        <ReusableBtn type="submit" disabled={loading}>
          {loading ? "Please wait..." : "Continue"}
        </ReusableBtn>
      </form>
    </CustomModal>
  );
}

export default SetPassword;
