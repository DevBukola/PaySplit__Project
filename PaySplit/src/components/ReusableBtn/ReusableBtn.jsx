import "./ReusableBtn.css";

export default function ReusableBtn(props) {
  const { children, btnStyle, onClick } = props;
  return (
    <button className={btnStyle ? btnStyle : "btn"} onClick={onClick}>
      {children}
    </button>
  );
}
