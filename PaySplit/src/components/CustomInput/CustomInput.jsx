import "./CustomInput.css";

export default function CustomInput({ label, id, error, ...props }) {
  return (
    <div className="input__group">
      <label htmlFor={id} className="input__label">
        {label}
      </label>
      <input
        id={id}
        className={`input__field ${error ? "input__field__error" : ""}`}
        aria-invalid={!!error}
        {...props}
      />
      {error && (
        <p className="input__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
