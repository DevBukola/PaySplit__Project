import { useState } from "react";
import "./LandingPage.css";
import { ArrowRight, Apple, Play } from "lucide-react";
import laptopMockup from "../../assets/pc-mockup.png";
import logo from "../../assets/logo.png";
import ReusableBtn from "../../components/ReusableBtn/ReusableBtn";
import Signup from "../Auth/Signup/Signup";
import Login from "../Auth/Login/Login";
import VerifyEmail from "../Auth/VerifyEmail/VerifyEmail";
import SetPassword from "../Auth/SetPassword/SetPassword";
import Welcome from "../Auth/Welcome/Welcome";
import KYC from "../KYC/KYC";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const [step, setStep] = useState(null);
  const [userEmail, setUserEmail] = useState("");
  const [setupToken, setSetupToken] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [userFirstName, setUserFirstName] = useState("");

  const navigate = useNavigate();

  return (
    <div className="landing">
      <header className="landing__header">
        <div className="landing__brand">
          <img src={logo} alt="Paysplit Logo" />
          <span className="landing__logo">Paysplit</span>
        </div>

        <nav className="landing__nav" aria-label="Main">
          <a href="#about">About PaySplit</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="landing__actions">
          <ReusableBtn
            type="button"
            btnStyle="landing__login"
            onClick={() => setStep("login")}
          >
            Login <ArrowRight size={14} />
          </ReusableBtn>
          <ReusableBtn type="button" onClick={() => setStep("signup")}>
            Get Started <ArrowRight size={14} />
          </ReusableBtn>
        </div>
      </header>
      <main className="landing__hero">
        <div className="landing__content">
          <h1 className="landing__title">
            We automate salary partitions that ignite financial clarity.
          </h1>

          <div className="landing__stores">
            <a
              href="#"
              className="landing__store"
              aria-label="Download on the App Store"
            >
              <Apple size={22} fill="currentColor" />
              <span>
                <small>Download on the</small>
                App Store
              </span>
            </a>
            <a
              href="#"
              className="landing__store"
              aria-label="Get it on Google Play"
            >
              <Play size={20} fill="currentColor" />
              <span>
                <small>Download on the</small>
                Google play
              </span>
            </a>
          </div>
        </div>

        <div className="landing__visual">
          <img src={laptopMockup} alt="PaySplit dashboard shown on a laptop" />
        </div>
      </main>
      {step === "signup" && (
        <Signup
          onClose={() => setStep(null)}
          onLogin={() => setStep("login")}
          onSignupSuccess={(returnedEmail) => {
            setUserEmail(returnedEmail);
            setStep("verify");
          }}
        />
      )}
      {step === "login" && (
        <Login
          onClose={() => setStep(null)}
          onSignup={() => setStep("signup")}
          onSuccess={(responseData) => {
            localStorage.setItem("accessToken", responseData.accessToken);
            localStorage.setItem("userFirstName", responseData.user.firstName);
            {
              /*stores the the token in the browser storage so kyc api can receive it. */
            }
            setAccessToken(responseData.accessToken);
            setUserFirstName(responseData.user.firstName);

            if (responseData.onboarding.nextStep === "kyc") {
              // setStep("kyc");
              navigate("/kyc");
            } else {
              // setStep("dashboard");
              navigate("/dashboard");
            }
          }}
        />
      )}
      {step === "verify" && (
        <VerifyEmail
          onClose={() => setStep(null)}
          email={userEmail}
          onVerificationSuccess={(returnedToken) => {
            setSetupToken(returnedToken);
            setStep("setPassword");
          }}
        />
      )}
      {step === "setPassword" && (
        <SetPassword
          onClose={() => setStep(null)}
          setupToken={setupToken}
          onSetPasswordSuccess={(responseData) => {
            // console.log(responseData);
            setAccessToken(responseData.accessToken);
            setUserFirstName(
              responseData.user.firstName,
            ); /* Needed to welcome the user using their name in the welcome page. */
            setStep("welcome");
          }}
        />
      )}

      {/* 
      setupToken is passed because the backend will need the token when it sends
      the password, to know that the person trying to create the password has
      successfully verified their email.
      */}
      {step === "welcome" && (
        <Welcome
          firstName={userFirstName}
          // onContinueToKyc={() => setStep("kyc")}
          // onGoToDashboard={() => setStep("dashboard")}
          onContinueToKyc={()=> navigate("/kyc")}
          onGoToDashboard={()=> navigate("/dashboard")}
        />
      )}
      {step === "kyc" && <KYC />}
    </div>
  );
}
