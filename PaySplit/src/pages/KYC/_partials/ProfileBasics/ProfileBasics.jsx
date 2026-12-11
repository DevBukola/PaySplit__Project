import "./ProfileBasics.css";

function ProfileBasics() {
  return (
    // The pale grey outer box
    <div className="top__div flex h-full flex-col rounded-xl border border-[var(--color-border-soft)] w-full">
      {/* My top bar: Previous and skip step. */}
      <div className="top__bar flex items-center justify-between px-4 py-3 text-sm">
        <button type="button" className=" top__bar-btn text-[var(--color-text-soft)]">
          &#8249;&nbsp; Previous
        </button>
        <button type="button" className="top__bar-btn text-[var(--color-primary)]" id="top__btn-skip">
          Skip step &nbsp;&#8250;
        </button>
      </div>

      {/* The white inner box */}
      <div className="bottom__div flex-1 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-white)]">
        <h2 className="text-2xl font-semibold text-[var(--color-text)]">
          Profile Basics
        </h2>
        <p className="mt-1 text-sm text-[var(--color-text-soft)]">
          Select your operating region and default currency for salary
          processing.
        </p>

        {/* I stop the page from reloading since this is only UI for now */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex-1"
        >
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
              defaultValue="NG"
              className="select__country-div h-14 w-full appearance-none rounded-lg border border-[var(--color-border)] bg-[var(--color-white)] text-sm text-[var(--color-text-soft)] outline-none focus:border-[var(--color-primary)]"
            >
              <option value="NG">Nigeria</option>
            </select>
            <span className="pointer-events-none absolute right-5 top-1/2 h-2 w-2 -translate-y-3/4 rotate-45 border-b border-r border-gray-400" />
          </div>

          <label
            htmlFor="phoneNumber"
            className="mt-5 text-sm font-medium text-[var(--color-text)]"
          >
            Mobile Phone Number
          </label>
          <div className="number__div mt-2 flex h-14 border border-[var(--color-border)] focus-within:border-[var(--color-primary)]">
            <div className="number__div relative">
              <select
                name="dialCode"
                aria-label="Country code"
                className="select h-full w-24 appearance-none bg-transparent pl-4 text-sm text-[var(--color-text-soft)] outline-none"
              >
                <option value="+234">+234</option>
              </select>
              <span className="pointer-events-none absolute right-4 top-1/2 h-1.5 w-1.5 -translate-y-3/4 rotate-45 border-b border-r border-gray-400" />
            </div>
            <input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              placeholder="800 456 7890"
              className="number__input min-w-0 flex-1 rounded-r-lg bg-transparent px-3 text-sm outline-none"
            />
          </div>

          <button
            type="submit"
            className="continue__btn h-14 w-full rounded-lg bg-[var(--color-primary)] text-sm font-medium text-white"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}

export default ProfileBasics;
