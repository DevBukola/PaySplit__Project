import "./CustomModal.css";

export default function CustomModal({
  title,
  subtitle,
  icon,
  onClose,
  children,
  wide,
}) {
  return (
    <div className="modal__overlay">
      <div className={`modal__content ${wide ? "modal__content--wide" : ""}`}>
        <button
          type="button"
          className="modal__close__btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>

        <div className="modal__header">
          {icon && (
            <div className="modal__logo__wrapper">
              <img src={icon} alt="" />
            </div>
          )}

          <div className="modal__heading">
            <h1 className="modal__title">{title}</h1>
            <p className="modal__subtitle">{subtitle}</p>
          </div>
        </div>

        <div className="modal__body">{children}</div>
      </div>
    </div>
  );
}
