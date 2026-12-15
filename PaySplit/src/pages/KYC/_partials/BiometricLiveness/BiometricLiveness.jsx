import "./BiometricLiveness.css";
import { useState, useRef, useEffect } from "react";
import ReusableBtn from "../../../../components/ReusableBtn/ReusableBtn";
import { submitLiveness } from "../../../../service/kycApi";

function BiometricLiveness({ onPrevious, onContinue }) {
  const [selfie, setSelfie] = useState(null);
  const [selfieError, setSelfieError] = useState("");
  // The URL of the photo I captured, and whether the success modal shows.
  const [selfieUrl, setSelfieUrl] = useState("");
  //   const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const videoRef = useRef(null);
  const cameraStreamRef = useRef(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });

        cameraStreamRef.current = stream;
        videoRef.current.srcObject = stream;
      } catch (error) {
        setSelfieError("Please allow camera access to continue.");
      }
    };

    startCamera();

    return () => {
      cameraStreamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const handleRetake = async () => {
    setSelfie(null);
    setSelfieUrl("");
    setSelfieError("");
    setShowPreview(false);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      cameraStreamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      setSelfieError("Please allow camera access to continue.");
    }
  };

  const handleTakeShot = (e) => {
    e.preventDefault();
    const video = videoRef.current;

    // videoWidth stays 0 until the camera has really started.
    if (!video || !video.videoWidth) {
      setSelfieError("The camera is not ready yet. Please wait a moment.");
      return;
    }

    // I draw the current video frame onto a canvas.
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0);

    // Then I turn the canvas into a JPG file.
    canvas.toBlob(
      (blob) => {
        const file = new File([blob], "selfie.jpg", { type: "image/jpeg" });

        if (file.size > 2 * 1024 * 1024) {
          setSelfieError("Image must not exceed 2MB.");
          return;
        }

        setSelfie(file);
        setSelfieUrl(URL.createObjectURL(file));
        setSelfieError("");

        // I switch the camera off now that I have my shot.
        cameraStreamRef.current?.getTracks().forEach((track) => track.stop());
        setShowPreview(false);
      },
      "image/jpeg",
      0.9,
    );
  };

  const handleContinue = async () => {
    const formData = new FormData();
    formData.append("selfie", selfie);

    try {
      setLoading(true);
      setSelfieError("");

      await submitLiveness(formData);

      onContinue();
    } catch (error) {
      setSelfieError(
        error.response?.data?.message ||
          "Liveness verification failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="biometric__div">
      <div className="biometric__top-bar">
        <button type="button" className="top__bar-btn" onClick={onPrevious}>
          &#8249;&nbsp; Previous
        </button>
        <button type="button" className="top__bar-btn biometric__skip">
          Skip step &nbsp;&#8250;
        </button>
      </div>

      <div className="biometric__content">
        <h2>Biometric Liveness Verification</h2>
        <p>
          Ensure you are in good lighting. Look directly into the camera frame.
        </p>

        <form onSubmit={handleTakeShot}>
          <div className="biometric__camera">
            {selfieUrl ? (
              <>
                {/* The blurred shot fills the box, the sharp copy sits in the circle. */}
                <img className="biometric__bg" src={selfieUrl} alt="" />
                <img
                  className="biometric__circle"
                  src={selfieUrl}
                  alt="Your captured selfie"
                />
              </>
            ) : (
              <>
                {/* autoPlay starts the preview, playsInline keeps it in the page, muted turns off audio. */}
                <video ref={videoRef} autoPlay playsInline muted />
                <div className="biometric__face-guide"></div>
              </>
            )}
          </div>
          <p className="text-center">Position your face inside the oval</p>

          {selfieUrl ? (
            <div className="biometric__actions">
              <ReusableBtn id="retake__btn" type="button" onClick={handleRetake}>
                Retake
              </ReusableBtn>

              <ReusableBtn
                type="button"
                onClick={handleContinue}
                disabled={loading}
              >
                {loading ? "Verifying..." : "Continue"}
              </ReusableBtn>
              <p className="text-center">Position your face inside the oval</p>
            </div>
          ) : (
            <ReusableBtn type="submit">Take shot</ReusableBtn>
          )}

          {selfieError && <p className="biometric__error">{selfieError}</p>}

          {/* <ReusableBtn type="submit">Take shot</ReusableBtn> */}
        </form>
      </div>

      {/* {showModal && (
        <div className="modal__overlay">
          <div
            className="modal__box"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <div className="modal__icon">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 id="modal-title">Identity Approved</h3>
            <p>
              Your BVN and liveness check have been authenticated by the
              provider.
            </p>
            <div className="modal__footer">
              <ReusableBtn type="button" onClick={onContinue}>
                Continue to Setup Checklist
              </ReusableBtn>
            </div>
          </div>
        </div>
      )} */}
    </div>
  );
}

export default BiometricLiveness;
