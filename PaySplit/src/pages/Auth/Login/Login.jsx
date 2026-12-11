import "./Login.css";
import CustomModal from "../../../components/CustomModal/CustomModal";
import CustomInput from "../../../components/CustomInput/CustomInput";
import ReusableBtn from "../../../components/ReusableBtn/ReusableBtn";
import { useState } from "react";
import { userLogin } from "../../../service/authApi";

function Login({ onClose, onSignup, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [apiError, setApiError] = useState("");
  const [errors, setErrors] = useState({});

  async function handleSubmit(e) {
    e.preventDefault();
    console.log("Login submitted");

    // frontend validation errors.
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    setApiError("");

    try {
      const response = await userLogin(email, password, rememberMe);
      console.log(response.data);
      onSuccess(response.data);
    } catch (error) {
      // setApiError(response?.data?.message || "Unable to login.");
      const message = error.response?.data?.message;

      // This prevents errors if the backend returns multiple validation messages in an array.
      setApiError(
        Array.isArray(message) ? message[0] : message || "Unable to log in.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <CustomModal
      title="Welcome back"
      subtitle="Log in to your account"
      onClose={onClose}
    >
      <form className="login__form" onSubmit={handleSubmit}>
        <CustomInput
          label="Email"
          id="loginEmail"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <CustomInput
          label="Password"
          id="loginPassword"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="login__remember__wrapper">
          <label className="login__remember">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            Remember for 30 days
          </label>

          <a href="#forgotPass">Forgot password?</a>
        </div>

        {/* only shows when the server sent back an error message, e.g, the 
        "cannot reach the server. Check your internet and try again."
         when trying to log in without connecting to the internet.  */}
        {apiError && (
          <p className="login__error" role="alert">
            {apiError}
          </p>
        )}

        <ReusableBtn type="submit" disabled={loading}>
          {loading ? "Please wait..." : "Log in"}
        </ReusableBtn>

        <p className="login__footer">
          Don't have an account?{" "}
          <button type="button" className="login__link" onClick={onSignup}>
            Create One
          </button>
        </p>
      </form>
    </CustomModal>
  );
}

export default Login;
