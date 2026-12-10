/**
 * Shared application brand mark.
 */
export default function BrandMark({ variant = 'default', className = '' }) {
  const strokeA = 'var(--color-primary-deep)';

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 28 28" width="26" height="26" aria-hidden="true" focusable="false" className="shrink-0 text-primary">
        <rect width="28" height="28" rx="7" fill="currentColor" />
        <path
          d="M8 20.5 V7.5 L20 20.5 V7.5"
          fill="none"
          stroke={strokeA}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-display text-[1.35rem] font-bold tracking-[-0.045em]">SkillUp</span>
    </span>
  );
}
