import "./Signup.css";
import CustomModal from "../../../components/CustomModal/CustomModal";
import logo from "../../../assets/logo.png";
import CustomInput from "../../../components/CustomInput/CustomInput";
import ReusableBtn from "../../../components/ReusableBtn/ReusableBtn";
import { useState } from "react";
import { signup } from "../../../service/authApi";

export default function Signup({ onClose, onLogin, onSignupSuccess }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    {
      /*frontend validation.*/
    }
    const newErrors = {};
    if (!firstName.trim()) newErrors.firstName = "Enter your first name";
    if (!lastName.trim()) newErrors.lastName = "Enter your last name";
    if (!/^\S+@\S+\.\S+$/.test(email))
      newErrors.email = "Enter a valid email address";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setApiError("");
    try {
      setLoading(true);
      const response = await signup(firstName, lastName, email);
      // console.log(response.data);
      onSignupSuccess(
        response.data.email,
      ); /*this sends the email returned by the backend to the parent component(Landing page) */
    } catch (err) {
      console.log(err.response?.data);
      setApiError(err.response?.data?.message || "Unable to create account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <CustomModal
      icon={logo}
      title="Create an account"
      subtitle="Enter your email to create account."
      onClose={onClose}
    >
      <form className="signup__form" onSubmit={handleSubmit}>
        <CustomInput
          label="First Name"
          id="firstName"
          placeholder="Enter first name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          error={errors.firstName}
        />
        <CustomInput
          label="Last Name"
          id="lastName"
          placeholder="Enter last name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          error={errors.lastName}
        />
        <CustomInput
          label="Email"
          id="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />

        {apiError && (
          <p className="signup__error" role="alert">
            {apiError}
          </p>
        )}

        <ReusableBtn type="submit" disabled={loading}>
          {loading ? "Please wait..." : "Confirm"}
        </ReusableBtn>

        <p className="signup__footer">
          Already have an account?{" "}
          <button type="button" className="signup__link" onClick={onLogin}>
            Sign in
          </button>
        </p>
      </form>
    </CustomModal>
  );
}
