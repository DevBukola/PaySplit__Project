import { useState, useEffect } from "react";
import ReusableBtn from "../../../../components/ReusableBtn/ReusableBtn";
import "./RuleStep.css";
import { getWallets } from "../../../../service/walletApi";
import { getBeneficiaries } from "../../../../service/beneficiaryApi";
import { createSplitRule } from "../../../../service/splitRuleApi";

// Priority 1 to 10.
const priorities = Array.from({ length: 10 }, (_, i) => i + 1);

function RuleStep({ onNext, onBack, onSkip }) {
  const [ruleName, setRuleName] = useState("");
  const [priority, setPriority] = useState("10");
  const [destination, setDestination] = useState("wallet");
  const [target, setTarget] = useState("");
  const [method, setMethod] = useState("fixed");
  const [value, setValue] = useState("");

  const [nameError, setNameError] = useState("");
  const [targetError, setTargetError] = useState("");
  const [valueError, setValueError] = useState("");

  const [wallets, setWallets] = useState([]);
  const [beneficiaries, setBeneficiaries] = useState([]);

  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const walletResponse = await getWallets();
        const beneficiaryResponse = await getBeneficiaries();
        // console.log(
        //   "Beneficiaries API response:",
        //   JSON.stringify(beneficiaryResponse.data, null, 2),
        // );

        // console.log("Wallets:", walletResponse.data);
        // console.log("Beneficiaries:", beneficiaryResponse.data);

        setWallets(walletResponse.data);
        setBeneficiaries(beneficiaryResponse.data.data || []);
      } catch (error) {
        console.log("Unable to fetch destinations:", error);
      }
    };

    fetchDestinations();
  }, []);

  // When I switch the card, the old choice no longer applies, so I clear it.
  const handleDestinationChange = (choice) => {
    setDestination(choice);
    setTarget("");
    setTargetError("");
  };

  const handleMethodChange = (choice) => {
    setMethod(choice);
    setValue("");
    setValueError("");
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();

  //   let hasError = false;

  //   if (!ruleName.trim()) {
  //     setNameError("Please, enter a rule name.");
  //     hasError = true;
  //   }

  //   if (!target) {
  //     setTargetError(
  //       destination === "wallet"
  //         ? "Please, select a wallet."
  //         : "Please, select a beneficiary.",
  //     );
  //     hasError = true;
  //   }

  //   if (!/^\d+$/.test(value) || Number(value) <= 0) {
  //     setValueError("Please, enter a valid value.");
  //     hasError = true;
  //   } else if (method === "percent" && Number(value) > 100) {
  //     // A percentage cannot go above 100.
  //     setValueError("Percentage cannot be more than 100.");
  //     hasError = true;
  //   }

  //   if (hasError) return;

  //   onNext();
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let hasError = false;

    setSubmitError("");

    if (!ruleName.trim()) {
      setNameError("Please, enter a rule name.");
      hasError = true;
    }

    if (!target) {
      setTargetError(
        destination === "wallet"
          ? "Please, select a wallet."
          : "Please, select a beneficiary.",
      );
      hasError = true;
    }

    if (!/^\d+$/.test(value) || Number(value) <= 0) {
      setValueError("Please, enter a valid value.");
      hasError = true;
    } else if (method === "percentage" && Number(value) > 100) {
      setValueError("Percentage cannot be more than 100.");
      hasError = true;
    }

    if (hasError) return;

    try {
      setIsSubmitting(true);

      await createSplitRule({
        name: ruleName.trim(),
        priority: Number(priority),
        destinationType: destination,
        ...(destination === "wallet"
          ? { walletId: target }
          : { beneficiaryId: target }),
        method,
        value: method === "fixed" ? Number(value) * 100 : Number(value),
        status: "active",
      });

      onNext();
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
          "Unable to create split rule. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="rule__form" onSubmit={handleSubmit}>
      <div className="rule__fields">
        <h3 className="rule__title">Create First Split Rule</h3>

        <div className="rule__row">
          <div className="rule__field">
            <label className="rule__label" htmlFor="ruleName">
              Rule Name *
            </label>
            <input
              id="ruleName"
              className="rule__input"
              type="text"
              placeholder="e.g Gift"
              value={ruleName}
              onChange={(e) => {
                setRuleName(e.target.value);
                setNameError("");
              }}
            />
            {nameError && <p className="rule__error">{nameError}</p>}
          </div>

          <div className="rule__field">
            <label className="rule__label" htmlFor="priority">
              Priority
            </label>
            <select
              id="priority"
              className="rule__input"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              {priorities.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="rule__field">
          <p className="rule__label">Destination Type *</p>
          <div className="rule__cards">
            <label
              className={`rule__card ${destination === "wallet" ? "rule__card--active" : ""}`}
            >
              <div>
                <span className="rule__card-title">Move to Wallet</span>
                <span className="rule__card-sub">
                  Internal budget, savings acc...
                </span>
              </div>
              <input
                type="radio"
                name="destination"
                checked={destination === "wallet"}
                onChange={() => handleDestinationChange("wallet")}
              />
            </label>

            <label
              className={`rule__card ${destination === "beneficiary" ? "rule__card--active" : ""}`}
            >
              <div>
                <span className="rule__card-title">Send to Beneficiary</span>
                <span className="rule__card-sub">External bank payout</span>
              </div>
              <input
                type="radio"
                name="destination"
                checked={destination === "beneficiary"}
                onChange={() => handleDestinationChange("beneficiary")}
              />
            </label>
          </div>
        </div>

        {/* The label and the options change with the card I picked. */}
        <div className="rule__field">
          <label className="rule__label" htmlFor="target">
            {destination === "wallet"
              ? "Select Wallet *"
              : "Select Beneficiary *"}
          </label>
          <select
            id="target"
            className="rule__input"
            value={target}
            onChange={(e) => {
              setTarget(e.target.value);
              setTargetError("");
            }}
          >
            <option value="">
              {destination === "wallet"
                ? "Select a wallet"
                : "Select a beneficiary"}
            </option>
            {destination === "wallet" ? (
              <>
                <>
                  {wallets.map((wallet) => (
                    <option key={wallet.id} value={wallet.id}>
                      {wallet.name}
                    </option>
                  ))}
                </>
              </>
            ) : (
              <>
                {beneficiaries.map((beneficiary) => (
                  <option key={beneficiary.id} value={beneficiary.id}>
                    {beneficiary.accountName} - {beneficiary.bankName} (
                    {beneficiary.maskedAccountNumber})
                  </option>
                ))}
              </>
            )}
          </select>
          {targetError && <p className="rule__error">{targetError}</p>}
        </div>

        <div className="rule__field">
          <p className="rule__label">Allocation Method & Value *</p>
          <div className="rule__toggle">
            <button
              type="button"
              className={`rule__toggle-btn ${method === "fixed" ? "rule__toggle-btn--active" : ""}`}
              onClick={() => handleMethodChange("fixed")}
            >
              Fix Amount (₦)
            </button>
            <button
              type="button"
              className={`rule__toggle-btn ${method === "percentage" ? "rule__toggle-btn--active" : ""}`}
              onClick={() => handleMethodChange("percentage")}
            >
              Percentage (%)
            </button>
          </div>
          <input
            className="rule__input"
            type="text"
            inputMode="numeric"
            aria-label="Allocation value"
            placeholder={method === "fixed" ? "e.g 30000" : "e.g 20"}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setValueError("");
            }}
          />
          {valueError && <p className="rule__error">{valueError}</p>}
          {submitError && <p className="rule__error">{submitError}</p>}
        </div>
      </div>
      <div className="rule__footer">
        <button type="button" className="rule__btn-outline" onClick={onBack}>
          Go Back
        </button>

        <div className="rule__footer-btn">
          <button type="button" className="rule__btn-outline" onClick={onSkip}>
            Skip for now
          </button>
          <ReusableBtn type="submit" disabled={isSubmitting} id="rule__btn-outline">
            {isSubmitting ? "Saving Rule..." : "Create Split Rule"}
          </ReusableBtn>
        </div>
      </div>
    </form>
  );
}

export default RuleStep;
