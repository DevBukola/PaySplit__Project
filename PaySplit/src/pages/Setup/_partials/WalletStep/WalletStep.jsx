import { useState, useEffect } from "react";
import ReusableBtn from "../../../../components/ReusableBtn/ReusableBtn";
import "./WalletStep.css";
import {
  getWalletCategories,
  getWalletColors,
  createWallet,
} from "../../../../service/walletApi";

{
  /* 
  FROM THE BACKEND.
  [
  {
    "key": "green",
    "hex": "#22A447"
  },
  {
    "key": "orange",
    "hex": "#F5582A"
  },
  {
    "key": "purple",
    "hex": "#8B3DF5"
  },
  {
    "key": "blue",
    "hex": "#4BA3F2"
  },
  {
    "key": "red",
    "hex": "#E5484D"
  },
  {
    "key": "yellow",
    "hex": "#F5B82A"
  },
  {
    "key": "teal",
    "hex": "#14B8A6"
  },
  {
    "key": "pink",
    "hex": "#EC4899"
  }
]
  
  */
}

function WalletStep({ onNext, onBack, onSkip }) {
  const [walletName, setWalletName] = useState("");
  const [category, setCategory] = useState("");
  const [budget, setBudget] = useState("");
  const [noTarget, setNoTarget] = useState(false);
  const [color, setColor] = useState("green");

  const [nameError, setNameError] = useState("");
  const [budgetError, setBudgetError] = useState("");
  const [categories, setCategories] = useState([]);
  const [categoryError, setCategoryError] = useState("");

  const [availableColors, setAvailableColors] = useState([]);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getWalletCategories();
        setCategories(response.data);
      } catch (error) {
        console.log("Category Error:", error.response?.data);
      }
    };

    const fetchColors = async () => {
      try {
        const response = await getWalletColors();
        setAvailableColors(response.data);
      } catch (error) {
        console.log("Color Error:", error.response?.data);
      }
    };

    fetchCategories();
    fetchColors();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    let hasError = false;

    if (!walletName.trim()) {
      setNameError("Please, enter a wallet name.");
      hasError = true;
    }

    // I only check the budget when "No Targeted Amount" is not ticked.
    if (!noTarget && (!/^\d+$/.test(budget) || Number(budget) <= 0)) {
      setBudgetError("Please, enter a target amount or tick the box.");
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
      await createWallet({
        name: walletName.trim(),
        categoryId: category,
        accentColor: color,
        targetAmount: noTarget ? null : Number(budget) * 100,
      });

      onNext();
    } catch (error) {
      const message = error.response?.data?.message;
      setSubmitError(message || "Unable to create wallet. Please try again.");
    }

    // onNext();
  };

  return (
    <form className="wallet__form" onSubmit={handleSubmit}>
      <div className="wallet__fields">
        <h3 className="wallet__title">Create First Wallet</h3>

        <div className="wallet__row">
          <div className="wallet__field">
            <label className="wallet__label" htmlFor="walletName">
              Wallet Name *
            </label>
            <input
              id="walletName"
              className="wallet__input"
              type="text"
              placeholder="e.g Children school fees"
              value={walletName}
              onChange={(e) => {
                setWalletName(e.target.value);
                setNameError("");
              }}
            />

            {nameError && <p className="wallet__error">{nameError}</p>}
          </div>

          <div className="wallet__field">
            <label className="wallet__label" htmlFor="category">
              Select Category
            </label>
            <select
              id="category"
              className="wallet__input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Select a category</option>

              {categories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>

            {categoryError && <p className="wallet__error">{categoryError}</p>}
          </div>
        </div>

        <div className="wallet__row">
          <div className="wallet__field">
            <label className="wallet__label" htmlFor="budget">
              Budget Target Amount (₦)
            </label>
            <input
              id="budget"
              className="wallet__input"
              type="text"
              inputMode="numeric"
              placeholder="e.g 1500000"
              value={budget}
              disabled={noTarget}
              onChange={(e) => {
                setBudget(e.target.value);
                setBudgetError("");
                setSubmitError("");
              }}
            />
            {budgetError && <p className="wallet__error">{budgetError}</p>}
            {submitError && <p className="wallet__error">{submitError}</p>}

            <label className="wallet__check">
              <input
                type="checkbox"
                checked={noTarget}
                onChange={(e) => {
                  setNoTarget(e.target.checked);
                  setBudget("");
                  setBudgetError("");
                  setSubmitError("");
                }}
              />
              No Targeted Amount
            </label>
          </div>

          <div className="wallet__field">
            <label className="wallet__label" htmlFor="accent">
              Accent Color
            </label>
            <div className="wallet__color">
              <span
                className="wallet__dot"
                style={{
                  background:
                    availableColors.find((item) => item.key === color)?.hex ||
                    "#ccc",
                }}
              ></span>
              <select
                id="accent"
                className="wallet__input"
                value={color}
                onChange={(e) => setColor(e.target.value)}
              >
                {availableColors.map((item) => (
                  <option key={item.key} value={item.key}>
                    {item.key.charAt(0).toUpperCase() + item.key.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="wallet__footer">
        <button type="button" className="wallet__btn-outline" onClick={onBack}>
          Go Back
        </button>

        <div className="wallet__footer-btn">
          <button
            type="button"
            className="wallet__btn-outline"
            onClick={onSkip}
          >
            Skip for now
          </button>

          <ReusableBtn type="submit" id="wallet__btn-outline">Create Wallet</ReusableBtn>
        </div>
      </div>
    </form>
  );
}

export default WalletStep;
