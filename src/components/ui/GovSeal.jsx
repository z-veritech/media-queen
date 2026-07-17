/**
 * Formal monogram seal — a custom "MG" roundel with a dotted ring,
 * evoking official government chrome without imitating the State Emblem
 * of India (whose use is legally restricted).
 */
export default function GovSeal({ size = 38, className = '' }) {
  const dots = Array.from({ length: 36 });
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={`gov-seal ${className}`.trim()}
      role="img"
      aria-label="Manoranjana Gupta official seal"
    >
      <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="3.5" />
      <circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" strokeWidth="1.5" />
      {dots.map((_, i) => {
        const angle = (i * 10 * Math.PI) / 180;
        return (
          <circle
            key={i}
            cx={50 + 41.5 * Math.cos(angle)}
            cy={50 + 41.5 * Math.sin(angle)}
            r="1.6"
            fill="currentColor"
          />
        );
      })}
      <text
        x="50"
        y="50"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="34"
        fontWeight="700"
        fill="currentColor"
      >
        MG
      </text>
    </svg>
  );
}
