/**
 * Creative brand emblem — a rounded "squircle" tile in the saffron brand
 * gradient with an "MG" monogram and a signature-style underline swoosh,
 * tying the mark to the handwritten wordmark. Replaces the formal roundel seal.
 */
export default function BrandMark({ size = 42, className = '' }) {
  const gid = 'brandmark-grad';
  const sid = 'brandmark-sheen';
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={`brand-mark ${className}`.trim()}
      role="img"
      aria-label="Manoranjana Gupta"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f79a4d" />
          <stop offset="0.5" stopColor="#f26522" />
          <stop offset="1" stopColor="#c14d15" />
        </linearGradient>
        <linearGradient id={sid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x="4" y="4" width="92" height="92" rx="26" fill={`url(#${gid})`} />
      <rect x="4" y="4" width="92" height="92" rx="26" fill={`url(#${sid})`} />
      <rect
        x="5.5"
        y="5.5"
        width="89"
        height="89"
        rx="24.5"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.4"
        strokeWidth="1.5"
      />

      <text
        x="50"
        y="49"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="42"
        fontWeight="700"
        fill="#ffffff"
        letterSpacing="-1"
      >
        MG
      </text>

      {/* signature-style flourish underline */}
      <path
        d="M28 70 C 40 79, 60 79, 72 68"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.9"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
