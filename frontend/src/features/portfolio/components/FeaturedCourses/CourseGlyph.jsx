/**
 * CourseGlyph — a distinct abstract mark per course, drawn rather than
 * loaded, so the showcase has real visual variety without stock imagery.
 * Each variant echoes the shape of its subject: layered frames for frontend,
 * nested rounds for design, stacked bars for data, converging lines for teams.
 */

const STROKE = 'var(--color-foreground)';

function Frames() {
  return (
    <>
      <rect x="46" y="34" width="108" height="76" rx="6" fill="var(--color-background)" stroke={STROKE} strokeWidth="2" />
      <rect x="62" y="50" width="108" height="76" rx="6" fill="var(--color-background)" stroke={STROKE} strokeWidth="2" />
      <path d="M78 74h60M78 90h44M78 106h28" stroke={STROKE} strokeWidth="2" strokeLinecap="round" />
    </>
  );
}

function Rounds() {
  return (
    <>
      <circle cx="108" cy="80" r="46" fill="var(--color-background)" stroke={STROKE} strokeWidth="2" />
      <circle cx="108" cy="80" r="28" fill="none" stroke={STROKE} strokeWidth="2" />
      <circle cx="108" cy="80" r="10" fill={STROKE} />
      <path d="M108 20v20M108 120v20M48 80h20M148 80h20" stroke={STROKE} strokeWidth="2" strokeLinecap="round" />
    </>
  );
}

function Bars() {
  return (
    <>
      <rect x="52" y="86" width="22" height="44" rx="3" fill="var(--color-background)" stroke={STROKE} strokeWidth="2" />
      <rect x="82" y="62" width="22" height="68" rx="3" fill="var(--color-background)" stroke={STROKE} strokeWidth="2" />
      <rect x="112" y="40" width="22" height="90" rx="3" fill="var(--color-background)" stroke={STROKE} strokeWidth="2" />
      <rect x="142" y="72" width="22" height="58" rx="3" fill="var(--color-background)" stroke={STROKE} strokeWidth="2" />
      <path d="M46 30h128" stroke={STROKE} strokeWidth="2" strokeLinecap="round" />
    </>
  );
}

function Converge() {
  return (
    <>
      <path d="M40 40h48v34" fill="none" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M176 40h-48v34" fill="none" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M88 74h40" stroke={STROKE} strokeWidth="2" strokeLinecap="round" />
      <path d="M108 74v28" stroke={STROKE} strokeWidth="2" strokeLinecap="round" />
      <rect x="76" y="102" width="64" height="30" rx="6" fill="var(--color-background)" stroke={STROKE} strokeWidth="2" />
    </>
  );
}

const VARIANTS = [Frames, Rounds, Bars, Converge];

export default function CourseGlyph({ variant = 0, className = '' }) {
  const Shape = VARIANTS[variant % VARIANTS.length];

  return (
    <svg
      viewBox="0 0 216 160"
      aria-hidden="true"
      focusable="false"
      className={`h-full w-full ${className}`}
    >
      <Shape />
    </svg>
  );
}
