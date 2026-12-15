import "./Stepper.css";

function Stepper({ steps, currentStep }) {
  return (
    <ol className="stepper">
      {steps.map((step, index) => {
        // done = already passed, active = where I am now, upcoming = still ahead.
        let status = "upcoming";
        if (index < currentStep) status = "done";
        if (index === currentStep) status = "active";

        return (
          <li
            key={step.label}
            className={`stepper__item stepper__item--${status}`}
          >
            {/* Numbers for now. I will swap in the design icons later. */}
            <span className="stepper__icon">{index + 1}</span>
            <span className="stepper__label">{step.label}</span>
            <span className="stepper__sub">{step.sub}</span>
          </li>
        );
      })}
    </ol>
  );
}

export default Stepper;
