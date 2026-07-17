export default function OnAirBadge({ label = 'Live' }) {
  return (
    <span className="on-air">
      <span className="on-air__dot" aria-hidden="true" />
      {label}
    </span>
  );
}
