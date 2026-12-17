import { useState } from "react";
import CustomModal from "../CustomModal/CustomModal";
import ReusableBtn from "../ReusableBtn/ReusableBtn";
import { updateSplitRule } from "../../service/splitRuleApi";
import "../../pages/Setup/_partials/WalletStep/WalletStep.css";

const priorities = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function ReconfigureRuleModal({ rule, onClose, onSaved }) {
  const [name, setName] = useState(rule.name);
  const [priority, setPriority] = useState(String(rule.priority));
  const [method, setMethod] = useState(rule.method);
  const [value, setValue] = useState(
    rule.method === "fixed" ? String(rule.value / 100) : String(rule.value),
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Enter a rule name.");
      return;
    }

    if (!(Number(value) > 0)) {
      setError("Enter a value greater than zero.");
      return;
    }

    if (method === "percentage" && Number(value) > 100) {
      setError("A percentage cannot be more than 100.");
      return;
    }

    setSaving(true);

    try {
      await updateSplitRule(rule.id, {
        name: name.trim(),
        priority: Number(priority),
        method,
        value:
          method === "fixed" ? Math.round(Number(value) * 100) : Number(value),
      });
      onSaved();
    } catch (err) {
      const message = err.response?.data?.message;
      setError(
        Array.isArray(message)
          ? message.join(", ")
          : message || "Unable to update the rule.",
      );
      setSaving(false);
    }
  };

  return (
    <CustomModal
      title="Reconfigure Rule"
      subtitle="Change how salary is split into this destination"
      onClose={onClose}
    >
      <form className="wallet__form" onSubmit={handleSubmit}>
        <div className="wallet__fields">
          <div className="wallet__row">
            <div className="wallet__field">
              <label className="wallet__label" htmlFor="ruleName">
                Rule Name *
              </label>
              <input
                id="ruleName"
                className="wallet__input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="wallet__field">
              <label className="wallet__label" htmlFor="rulePriority">
                Priority
              </label>
              <select
                id="rulePriority"
                className="wallet__input"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                {priorities.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="wallet__row">
            <div className="wallet__field">
              <label className="wallet__label" htmlFor="ruleMethod">
                Allocation Method
              </label>
              <select
                id="ruleMethod"
                className="wallet__input"
                value={method}
                onChange={(e) => {
                  setMethod(e.target.value);
                  setValue("");
                }}
              >
                <option value="fixed">Fixed amount (₦)</option>
                <option value="percentage">Percentage (%)</option>
              </select>
            </div>

            <div className="wallet__field">
              <label className="wallet__label" htmlFor="ruleValue">
                Value
              </label>
              <input
                id="ruleValue"
                className="wallet__input"
                inputMode="decimal"
                placeholder={method === "fixed" ? "e.g 30000" : "e.g 20"}
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
            </div>
          </div>

          {error && <p className="wallet__error">{error}</p>}
        </div>

        <div className="wallet__footer">
          <button
            type="button"
            className="wallet__btn-outline"
            onClick={onClose}
          >
            Cancel
          </button>
          <ReusableBtn type="submit">
            {saving ? "Saving..." : "Save Rule"}
          </ReusableBtn>
        </div>
      </form>
    </CustomModal>
  );
}
