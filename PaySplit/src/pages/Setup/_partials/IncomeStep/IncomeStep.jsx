import { useState } from "react";
import ReusableBtn from "../../../../components/ReusableBtn/ReusableBtn";
import CustomInput from "../../../../components/CustomInput/CustomInput";
import "./IncomeStep.css";
import { saveIncome } from "../../../../service/incomeApi";

const days = Array.from({ length: 31 }, (_, i) => i + 1);

function IncomeStep({ onNext }) {
  const [employer, setEmployer] = useState("");
  const [salary, setSalary] = useState("");
  const [payday, setPayday] = useState("");

  const [employerError, setEmployerError] = useState("");
  const [salaryError, setSalaryError] = useState("");
  const [paydayError, setPaydayError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    let hasError = false;

    if (!employer.trim()) {
      setEmployerError("Please, enter your employer's name.");
      hasError = true;
    }

    if (!/^\d+$/.test(salary) || Number(salary) <= 0) {
      setSalaryError("Please, enter a valid salary amount.");
      hasError = true;
    }

    if (!payday) {
      setPaydayError("Please, select your payday.");
      hasError = true;
    }

    if (hasError) return;

    try {
      await saveIncome({
        employerName: employer.trim(),
        monthlyAmount: Number(salary) * 100,
        paydayDay: Number(payday),
      });

      onNext();
    } catch (error) {
      console.error("Income Error:", error.response?.data || error);
      setPaydayError(
        error.response?.data?.message ||
          "Unable to save income. Please try again.",
      );
    }
  };
  return (
    <form className="income__form" onSubmit={handleSubmit}>
      <div className="income__fields">
        <h3 className="income__title">Salary Income Source</h3>

        <div className="income__field">
          <label className="income__label" htmlFor="employer">
            Employer
          </label>
          <CustomInput
            id="employer"
            className="income__input"
            type="text"
            placeholder="e.g Talent Nation"
            value={employer}
            onChange={(e) => {
              setEmployer(e.target.value);
              setEmployerError("");
            }}
          />
          {employerError && <p className="income__error">{employerError}</p>}
        </div>

        <div className="income__row">
          <div className="income__field">
            <label className="income__label" htmlFor="salary">
              Monthly Salary Amount
            </label>
            <CustomInput
              id="salary"
              className="income__input"
              type="text"
              inputMode="numeric"
              placeholder="e.g 850000"
              value={salary}
              onChange={(e) => {
                setSalary(e.target.value);
                setSalaryError("");
              }}
            />
            {salaryError && <p className="income__error">{salaryError}</p>}
          </div>

          <div className="income__field">
            <label className="income__label" htmlFor="payday">
              Expected Payday Day of Month
            </label>
            <select
              id="payday"
              className="income__input"
              value={payday}
              onChange={(e) => {
                setPayday(e.target.value);
                setPaydayError("");
              }}
            >
              <option value="">Select day</option>
              {days.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
            {paydayError && <p className="income__error">{paydayError}</p>}
          </div>
        </div>
      </div>

      <div className="income__footer">
        <button type="button" className="income__btn-outline" onClick={onNext}>
          Skip
        </button>
        <div className="income__footer-btn">
          <ReusableBtn id="income__btn-outline" type="submit">Next</ReusableBtn>
        </div>
      </div>
    </form>
  );
}

export default IncomeStep;
