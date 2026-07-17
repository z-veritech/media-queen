export default function LowerThird({ label, title, animated = true }) {
  return (
    <div className={`lower-third${animated ? ' lower-third--animated' : ''}`} aria-hidden="true">
      <div className="lower-third__bar">
        <span>{label}</span>
      </div>
      <div className="lower-third__title">
        <h2>{title}</h2>
      </div>
    </div>
  );
}
