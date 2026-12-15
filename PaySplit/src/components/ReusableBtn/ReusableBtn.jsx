import "./ReusableBtn.css";

export default function ReusableBtn({
  children,
  btnStyle,
  type = "button",
  ...props
}) {
  return (
    <button type={type} className={btnStyle ? btnStyle : "btn"} {...props}>
      {children}
    </button>
  );
}
