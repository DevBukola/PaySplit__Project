import "./IdentityVerification.css";
import { useState } from "react";
import ReusableBtn from "../../../../components/ReusableBtn/ReusableBtn";
import {
  verifyInternationalIdentity,
  verifyNigeriaIdentity,
} from "../../../../service/kycApi";

function IdentityVerification({
  idMethod,
  setIdMethod,
  onPrevious,
  onContinue,
}) {
  //   const [idMethod, setIdMethod] = useState("bvn");
  const [region, setRegion] = useState("nigeria");
  const [idNumber, setIdNumber] = useState("");
  const [idError, setIdError] = useState("");
  const [loading, setLoading] = useState(false);

  // For the International ID.
  const [intlMethod, setIntlMethod] = useState("passport");
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");

  const handleContinue = async (e) => {
    e.preventDefault();

    if (!idNumber.trim() && idMethod === "nin") {
      setIdError("Please, enter your ID number.");
      return;
    }

    if (!idNumber.trim() && idMethod === "bvn") {
      setIdError("Please, enter your BVN number.");
      return;
    }

    // setIdError("");

    // onContinue();
    setIdError("");

    try {
      setLoading(true);
      await verifyNigeriaIdentity(idMethod, idNumber.trim());
      onContinue();
    } catch (error) {
      setIdError(
        error.response?.data?.message ||
          "Identity verification failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleMethodChange = (method) => {
    setIdMethod(method);
    setIdError("");
    setIdNumber("");
  };

  // Same job as handleMethodChange, but for Passport / Driver's License
  const handleIntlMethodChange = (method) => {
    setIntlMethod(method);
    setFile(null);
    setFileError("");
  };

  // Checking the file's type and size before accepting it.
  const handleFile = (selected) => {
    if (!selected) return;

    const allowedTypes = ["image/png", "image/jpeg"];
    const maxSize = 2 * 1024 * 1024; // 2MB

    if (!allowedTypes.includes(selected.type)) {
      setFile(null);
      setFileError("Please, upload a PNG or JPG file.");
      return;
    }

    if (selected.size > maxSize) {
      setFile(null);
      setFileError("File is too large. The maximum size is 2MB.");
      return;
    }

    setFile(selected);
    setFileError("");
  };

  const handleDrop = (e) => {
    e.preventDefault(); // stops the browser from opening the file.
    handleFile(e.dataTransfer.files[0]);
  };

  const handleInternationalSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      setFileError("Please, upload your document.");
      return;
    }

    // setFileError("");
    // onContinue();

    setFileError("");

    const formData = new FormData();
    formData.append("documentType", intlMethod);
    formData.append("front", file);

    try {
      setLoading(true);
      await verifyInternationalIdentity(formData);
      onContinue();
    } catch (error) {
      setFileError(
        error.response?.data?.message ||
          "Document verification failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="identity__div">
      {/* Top bar */}
      <div className="identity__top-bar">
        <button type="button" className="top__bar-btn" onClick={onPrevious}>
          &#8249;&nbsp; Previous
        </button>
        <button type="button" className="top__bar-btn identity__skip">
          Skip step &nbsp;&#8250;
        </button>
      </div>

      <div className="identity__content">
        <h2>Select Verification Region</h2>
        <p>
          Provide government identification credentials corresponding to your
          country.
        </p>

        {/* My two region cards. */}
        <div className="region__cards">
          <label
            className={`region__card ${region === "nigeria" ? "region__card--active" : ""}`}
          >
            <div>
              <span className="region__title">Nigeria Identity</span>
              <span className="region__sub">BVN + NIN</span>
            </div>
            <input
              type="radio"
              name="region"
              value="nigeria"
              checked={region === "nigeria"}
              onChange={(e) => setRegion(e.target.value)}
            />
          </label>

          <label
            className={`region__card ${region === "international" ? "region__card--active" : ""}`}
          >
            <div>
              <span className="region__title">International ID</span>
              <span className="region__sub">Passport / Driver's License</span>
            </div>
            <input
              type="radio"
              name="region"
              value="international"
              checked={region === "international"}
              onChange={(e) => setRegion(e.target.value)}
            />
          </label>
        </div>

        {region === "nigeria" && (
          <form onSubmit={handleContinue}>
            <p className="identity__label">
              Select Identity Verification Method *
            </p>

            <div className="method__toggle">
              <button
                type="button"
                className={`method__btn ${idMethod === "bvn" ? "method__btn--active" : ""}`}
                onClick={() => handleMethodChange("bvn")}
              >
                Bank Verification Number (BVN)
              </button>
              <button
                type="button"
                className={`method__btn ${idMethod === "nin" ? "method__btn--active" : ""}`}
                onClick={() => handleMethodChange("nin")}
              >
                National ID (NIN)
              </button>
            </div>

            <input
              id="idNumber"
              type="text"
              aria-label={idMethod === "bvn" ? "BVN number" : "NIN number"}
              value={idNumber}
              onChange={(e) => {
                setIdNumber(e.target.value);
                setIdError("");
              }}
              placeholder="e.g., 22234918239"
            />

            {idError && <p className="identity__error">{idError}</p>}

            <p className="identity__hint">
              {idMethod === "bvn"
                ? "Dial *565*0# on your registered mobile number to check BVN. Your identifier is strictly encrypted and transmitted via secure TLS to the approved verification provider. It is never logged in plaintext."
                : "Enter the 11-digit NIN on your National Identity slip or card. Your identifier is strictly encrypted and transmitted via secure TLS to the approved verification provider. It is never logged in plaintext."}
            </p>

            <div className="identity__submit">
              <ReusableBtn type="submit" disabled={loading}>
                {loading ? "Verifying..." : `Verify ${idMethod.toUpperCase()}`}
              </ReusableBtn>
            </div>
          </form>
        )}

        {region === "international" && (
          <form onSubmit={handleInternationalSubmit}>
            <p className="identity__label">
              Select Identity Verification Method *
            </p>

            <div className="method__toggle">
              <button
                type="button"
                className={`method__btn ${intlMethod === "passport" ? "method__btn--active" : ""}`}
                onClick={() => handleIntlMethodChange("passport")}
              >
                Passport
              </button>
              <button
                type="button"
                className={`method__btn ${intlMethod === "drivers_license" ? "method__btn--active" : ""}`}
                onClick={() => handleIntlMethodChange("drivers_license")}
              >
                Driver&apos;s License
              </button>
            </div>

            <label
              className="upload__box"
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
            >
              <span className="upload__icon">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
                </svg>
              </span>

              {file ? (
                <span className="upload__text">
                  <strong>{file.name}</strong> selected. Click to replace
                </span>
              ) : (
                <span className="upload__text">
                  <strong>Click to upload</strong> or drag and drop
                </span>
              )}

              <span className="upload__hint">PNG, JPG (up to 2MB)</span>

              <input
                type="file"
                accept="image/png, image/jpeg"
                hidden
                onChange={(e) => handleFile(e.target.files[0])}
              />
            </label>

            {fileError && <p className="identity__error">{fileError}</p>}

            <div className="identity__submit">
              <ReusableBtn type="submit" disabled={loading}>
                {loading ? "Verifying..." : "Submit for verification"}
              </ReusableBtn>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default IdentityVerification;
