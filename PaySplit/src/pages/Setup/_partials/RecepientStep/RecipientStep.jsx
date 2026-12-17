import { useState, useEffect } from "react";
import ReusableBtn from "../../../../components/ReusableBtn/ReusableBtn";
import "./RecipientStep.css";
import {
  getBanks,
  resolveAccount,
  createBeneficiary,
} from "../../../../service/beneficiaryApi";
import { getWalletCategories } from "../../../../service/walletApi";

function RecipientStep({ onNext, onBack, onSkip }) {
  const [bank, setBank] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [categoryError, setCategoryError] = useState("");
  const [narration, setNarration] = useState("");

  const [bankError, setBankError] = useState("");
  const [accountError, setAccountError] = useState("");
  const [banks, setBanks] = useState([]);
  const [bankCode, setBankCode] = useState("");
  const [accountName, setAccountName] = useState("");
  const [resolving, setResolving] = useState(false);

  const [submitError, setSubmitError] = useState("");
  //fetching banks from the backend.
  useEffect(() => {
    const fetchBanks = async () => {
      try {
        const response = await getBanks();
        setBanks(response.data);
      } catch (error) {
        console.log("Banks Error:", error.response?.data);
      }
    };

    const fetchCategories = async () => {
      try {
        const response = await getWalletCategories();
        setCategories(response.data);
      } catch (error) {
        console.log("Category Error:", error.response?.data);
      }
    };

    fetchBanks();
    fetchCategories();
  }, []);

  const handleResolveAccount = async (selectedBankCode, number) => {
    try {
      setResolving(true);
      setAccountName("");

      const response = await resolveAccount({
        bankCode: selectedBankCode,
        accountNumber: number,
      });

      setAccountName(response.data.accountName);
    } catch (error) {
      console.log("Account Resolution Error:", error.response?.data);
      setAccountError(
        error.response?.data?.message || "Unable to verify this account.",
      );
    } finally {
      setResolving(false);
    }
  };

  // It is valid only when the account number is exactly 10 digits.
  const accountIsValid = /^\d{10}$/.test(accountNumber);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitError("");

    let hasError = false;

    if (!bank) {
      setBankError("Please, select a bank.");
      hasError = true;
    }

    if (!accountIsValid) {
      setAccountError("Account number must be exactly 10 digits.");
      hasError = true;
    }

    if (accountIsValid && !accountName) {
      setAccountError("Please, verify the account number.");
      hasError = true;
    }

    if (!category) {
      setCategoryError("Please, select a category.");
      hasError = true;
    } else {
      setCategoryError("");
    }

    if (hasError) return;

    try {
      await createBeneficiary({
        bankCode,
        accountNumber,
        categoryId: category,
        narration: narration.trim(),
      });

      onNext();
    } catch (error) {
      console.log("Beneficiary Error:", error.response?.data);
      setSubmitError(
        error.response?.data?.message ||
          "Unable to add beneficiary. Please try again.",
      );
    }
    // onNext();
  };

  return (
    <form className="recipient__form" onSubmit={handleSubmit}>
      <div className="recipient__fields">
        <h3 className="recipient__title">Create First Recipient/Beneficiary</h3>

        <div className="recipient__box">
          <div className="recipient__field">
            <label className="recipient__label" htmlFor="bank">
              Bank Name *
            </label>
            <select
              id="bank"
              className="recipient__input"
              value={bank}
              onChange={(e) => {
                setBankCode(e.target.value);
                setBank(e.target.options[e.target.selectedIndex].text);
                setBank(e.target.value);
                setBankError("");
                setSubmitError("");

                if (accountNumber.length === 10 && e.target.value) {
                  handleResolveAccount(e.target.value, accountNumber);
                }
              }}
            >
              <option value="">e.g Access Bank</option>

              {banks.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.name}
                </option>
              ))}
            </select>
            {bankError && <p className="recipient__error">{bankError}</p>}
          </div>

          <div className="recipient__row">
            <div className="recipient__field">
              <label className="recipient__label" htmlFor="accountNumber">
                Account Number (10 Digits)
              </label>
              <input
                id="accountNumber"
                className="recipient__input"
                type="text"
                inputMode="numeric"
                maxLength={10}
                placeholder="e.g 1234567898"
                value={accountNumber}
                onChange={(e) => {
                  const value = e.target.value;
                  setAccountNumber(value);
                  setAccountError("");
                  setAccountName("");
                  setSubmitError("");

                  if (value.length === 10 && bankCode) {
                    handleResolveAccount(bankCode, value);
                  }
                }}
              />
              {accountError && (
                <p className="recipient__error">{accountError}</p>
              )}
            </div>

            {resolving && (
              <p className="recipient__name">Verifying account...</p>
            )}

            {accountName && <p className="recipient__name">{accountName} ✓</p>}
            {submitError && <p className="recipient__error">{submitError}</p>}

            <div className="recipient__field">
              <label className="recipient__label" htmlFor="recipientCategory">
                Select Category
              </label>
              <select
                id="recipientCategory"
                className="recipient__input"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setCategoryError("");
                }}
              >
                <option value="">Select a category</option>

                {categories.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="recipient__field">
            <label className="recipient__label" htmlFor="narration">
              Payment Narration / Reference Note (optional)
            </label>
            <input
              id="narration"
              className="recipient__input"
              type="text"
              placeholder="e.g., payment for rent"
              value={narration}
              onChange={(e) => setNarration(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="recipient__footer">
        <button
          type="button"
          className="recipient__btn-outline"
          onClick={onBack}
        >
          Go Back
        </button>
        <div className="recipient__footer-btn">
          <button
            type="button"
            className="recipient__btn-outline"
            onClick={onSkip}
          >
            Skip for now
          </button>

          <ReusableBtn type="submit" id="recipient__btn-outline">
            Create Beneficiary
          </ReusableBtn>
        </div>
      </div>
    </form>
  );
}

export default RecipientStep;
