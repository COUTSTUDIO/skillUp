/**
 * ProgressRing — a circular progress mark. The ring is decorative: every use
 * sits beside text that states the value, so it is hidden from assistive tech.
 * Children (an icon, say) are centred inside the ring.
 */
export default function ProgressRing({
  value,
  size = 20,
  stroke = 3,
  color = 'var(--color-foreground)',
  track = 'var(--color-primary-tint)',
  children,
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.min(Math.max(value, 0), 100) / 100);
  const centre = size / 2;

  return (
    <span
      aria-hidden="true"
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="absolute inset-0 -rotate-90">
        <circle cx={centre} cy={centre} r={radius} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={centre}
          cy={centre}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      {children}
    </span>
  );
}
