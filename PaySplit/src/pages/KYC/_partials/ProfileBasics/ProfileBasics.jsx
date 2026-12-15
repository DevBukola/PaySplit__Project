import "./ProfileBasics.css";
import { useState, useEffect } from "react";
import ReusableBtn from "../../../../components/ReusableBtn/ReusableBtn";
import { saveKycProfile } from "../../../../service/kycApi";
import { getCountries } from "../../../../service/kycApi";

function ProfileBasics({ onContinue }) {
  const [country, setCountry] = useState("NG");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryError, setCountryError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [countries, setCountries] = useState([]);
  const [dialCode, setDialCode] = useState("+234");

  {
    /* 
0: {code: 'NG', name: 'Nigeria', dialCode: '+234', currency: 'NGN', region: 'nigeria', …}
1: {code: 'GH', name: 'Ghana', dialCode: '+233', currency: 'GHS', region: 'international', …}
2: {code: 'KE', name: 'Kenya', dialCode: '+254', currency: 'KES', region: 'international', …}
3: {code: 'ZA', name: 'South Africa', dialCode: '+27', currency: 'ZAR', region: 'international', …}
4: {code: 'GB', name: 'United Kingdom', dialCode: '+44', currency: 'GBP', region: 'international', …}
5: {code: 'US', name: 'United States', dialCode: '+1', currency: 'USD', region: 'international', …}
  
  */
  }

  useEffect(() => {
    getCountries()
      // .then((response) => console.log(response.data))
      .then((response) => setCountries(response.data))
      .catch((error) => console.log(error));
  }, []);

  const handleContinue = async (e) => {
    e.preventDefault();
    // console.log("Form submitted!");

    let hasError = false;

    if (!country) {
      setCountryError("Please, select your country.");
      // return;
      hasError = true;
    } else {
      setCountryError("");
    }

    if (!phoneNumber.trim()) {
      setPhoneError("Please, enter your phone number.");
      // return;
      hasError = true;
    } else {
      setPhoneError("");
    }

    const digits = phoneNumber.replace(/\D/g, "");

    if (phoneNumber.trim() && (digits.length < 7 || digits.length > 15)) {
      setPhoneError("Enter a valid phone number.");
      hasError = true;
    }

    if (hasError) return;

    try {
      setLoading(true);
      setApiError("");

      await saveKycProfile(country, phoneNumber);
      onContinue();
    } catch (error) {
      // console.log(error.response.data);
      setApiError(
        error.response?.data?.message ||
          "Unable to save your profile. Please try again.",
      );
    } finally {
      setLoading(false);
    }

    // onContinue();
  };

  return (
    <div className="top__div flex h-full flex-col rounded-xl border border-[var(--color-border-soft)] w-full">
      {/* My top bar: Previous and skip step. */}
      <div className="top__bar flex items-center justify-between px-4 py-3 text-sm">
        <button
          type="button"
          className=" top__bar-btn text-[var(--color-text-soft)]"
        >
          &#8249;&nbsp; Previous
        </button>
        <button
          type="button"
          className="top__bar-btn text-[var(--color-primary)]"
          id="top__btn-skip"
        >
          Skip step &nbsp;&#8250;
        </button>
      </div>

      {/* The white inner box */}
      <div className="bottom__div flex-1 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-white)]">
        <h2 className="text-xl font-semibold md:text-2xl text-[var(--color-text)]">
          Profile Basics
        </h2>
        <p className="mt-1 text-sm text-[var(--color-text-soft)]">
          Select your operating region and default currency for salary
          processing.
        </p>

        <form onSubmit={handleContinue} className="flex-1">
          <label
            htmlFor="country"
            className="text-sm font-medium text-[var(--color-text)]"
          >
            Country
          </label>
          <div className="relative mt-2">
            <select
              id="country"
              name="country"
              // defaultValue="NG"
              value={country}
              onChange={(e) => {
                const selectedCountry = countries.find(
                  (item) => item.code === e.target.value,
                );

                setCountry(e.target.value);
                setDialCode(selectedCountry?.dialCode || "");
                setCountryError("");
              }}
              className="select__country-div h-14 w-full appearance-none rounded-lg border border-[var(--color-border)] bg-[var(--color-white)] text-base md:text-sm text-[var(--color-text-soft)] outline-none focus:border-[var(--color-primary)]"
            >
              {/* <option value="NG">Nigeria</option> */}
              {countries.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.name}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-5 top-1/2 h-2 w-2 -translate-y-3/4 rotate-45 border-b border-r border-gray-400" />
          </div>

          {countryError && (
            <p className="contry__error text-[12px] text-[var(--color-error)]">
              {countryError}
            </p>
          )}

          <label
            htmlFor="phoneNumber"
            className="mt-5 text-sm font-medium text-[var(--color-text)]"
          >
            Mobile Phone Number
          </label>
          <div className="mt-2 flex h-14 overflow-hidden rounded-lg border border-[var(--color-border)] focus-within:border-[var(--color-primary)]">
            <div className="number__div relative">
              <select
                name="dialCode"
                aria-label="Country code"
                value={dialCode}
                onChange={(e) => {
                  const selectedCountry = countries.find(
                    (item) => item.dialCode === e.target.value,
                  );

                  setDialCode(e.target.value);

                  if (selectedCountry) {
                    setCountry(selectedCountry.code);
                  }
                }}
                className="select h-full w-34 appearance-none border-r border-[var(--color-border)] bg-transparent pl-4 text-base md:text-sm text-[var(--color-text-soft)] outline-none"
              >
                {countries.map((item) => (
                  <option
                    className="dialcode__div"
                    key={item.code}
                    value={item.dialCode}
                  >
                    {item.dialCode} ({item.name})
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-4 top-1/2 h-1.5 w-1.5 -translate-y-3/4 rotate-45 border-b border-r border-gray-400" />
            </div>
            <input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              placeholder="800 456 7890"
              value={phoneNumber}
              onChange={(e) => {
                setPhoneNumber(e.target.value);
                setPhoneError("");
              }}
              className="number__input min-w-0 flex-1 rounded-r-lg bg-transparent px-3 text-base outline-none md:text-sm"
            />
          </div>

          {phoneError && (
            <p className="contry__error text-[12px] text-[var(--color-error)]">
              {phoneError}
            </p>
          )}

          {/* <button
            type="submit"
            className="continue__btn h-14 w-full rounded-lg bg-[var(--color-primary)] text-sm font-medium text-white"
          >
            Continue
          </button> */}
          {apiError && (
            <p className="text-[12px] text-[var(--color-error)]">{apiError}</p>
          )}
          <div>
            <ReusableBtn type="submit" disabled={loading}>
              {loading ? "Saving..." : "Continue"}
            </ReusableBtn>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProfileBasics;
