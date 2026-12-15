import "./ProgressRing.css";

export default function ProgressRing({
  percent,
  secondPercent = 0,
  size = 120,
  children,
}) {
  // A full circle is 360deg, so 1% is 3.6deg.
  const first = percent * 3.6;
  const second = first + secondPercent * 3.6;

  return (
    <div
      className="progressRing"
      style={{
        width: size,
        height: size,
        background: `conic-gradient(
          var(--color-primary) 0deg ${first}deg,
          var(--color-text) ${first}deg ${second}deg,
          #e5e7eb ${second}deg 360deg
        )`,
      }}
    >
      <div className="progressRing__inner">{children}</div>
    </div>
  );
}
