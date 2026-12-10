/**
 * ProjectVisual — a distinct drawn composition per project.
 *
 * Each variant sketches the shape of the thing that was actually built: a
 * ledger of rows, a triage queue, a route with stops, a week of shifts. They
 * stand in for screenshots without pretending to be real product imagery, and
 * varying them stops the gallery reading as four copies of one placeholder.
 */

const CANVAS = {
  primary: 'bg-primary-tint',
  secondary: 'bg-secondary-tint',
};

const LINE = 'var(--color-foreground)';
const PAPER = 'var(--color-background)';

/* A ledger: stacked invoice rows with a totals bar. */
function Ledger() {
  return (
    <g stroke={LINE} strokeWidth="2" fill="none">
      <rect x="30" y="26" width="240" height="148" rx="8" fill={PAPER} />
      <path d="M30 58h240" />
      <path d="M52 44h44" strokeLinecap="round" />
      <path d="M52 80h120M52 104h96M52 128h136" strokeLinecap="round" />
      <path d="M212 80h36M212 104h36M212 128h36" strokeLinecap="round" />
      <path d="M30 150h240" />
      <rect x="196" y="158" width="52" height="0" />
      <path d="M52 162h60" strokeLinecap="round" />
      <path d="M204 162h44" strokeLinecap="round" strokeWidth="4" />
    </g>
  );
}

/* A triage queue: waiting rows with one pulled to the front. */
function Queue() {
  return (
    <g stroke={LINE} strokeWidth="2" fill="none">
      <rect x="40" y="30" width="150" height="34" rx="6" fill={PAPER} />
      <circle cx="60" cy="47" r="7" />
      <path d="M78 47h88" strokeLinecap="round" />

      <rect x="40" y="76" width="150" height="34" rx="6" fill={PAPER} />
      <circle cx="60" cy="93" r="7" />
      <path d="M78 93h66" strokeLinecap="round" />

      <rect x="70" y="122" width="180" height="46" rx="8" fill={PAPER} strokeWidth="3" />
      <circle cx="94" cy="145" r="9" fill={LINE} />
      <path d="M114 138h104M114 152h72" strokeLinecap="round" />

      <path d="M214 60v34M214 94l-8-10M214 94l8-10" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/* A transit route: a line through stops, one delayed. */
function Route() {
  return (
    <g stroke={LINE} strokeWidth="2" fill="none">
      <path
        d="M34 142 L92 142 L128 96 L186 96 L222 52 L272 52"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="34" cy="142" r="8" fill={PAPER} />
      <circle cx="92" cy="142" r="8" fill={PAPER} />
      <circle cx="128" cy="96" r="8" fill={PAPER} />
      <circle cx="186" cy="96" r="11" fill={LINE} />
      <circle cx="222" cy="52" r="8" fill={PAPER} />
      <circle cx="272" cy="52" r="8" fill={PAPER} />
      <path d="M170 60h32" strokeLinecap="round" />
      <path d="M186 36v10" strokeLinecap="round" />
    </g>
  );
}

/* A shift grid: a week with assigned slots filled. */
function Grid() {
  const cols = [0, 1, 2, 3, 4];
  const rows = [0, 1, 2];
  const filled = new Set(['0-1', '1-0', '1-3', '2-2', '2-4', '0-4']);

  return (
    <g stroke={LINE} strokeWidth="2" fill="none">
      <path d="M46 40h208" strokeLinecap="round" />
      {rows.map((r) =>
        cols.map((c) => {
          const key = `${r}-${c}`;
          return (
            <rect
              key={key}
              x={46 + c * 42}
              y={58 + r * 42}
              width="34"
              height="34"
              rx="5"
              fill={filled.has(key) ? LINE : PAPER}
            />
          );
        }),
      )}
    </g>
  );
}

const VARIANTS = [Ledger, Queue, Route, Grid];

export default function ProjectVisual({ accent, size, variant = 0 }) {
  const Shape = VARIANTS[variant % VARIANTS.length];
  const height = size === 'tall' ? 'h-72 sm:h-96' : 'h-56 sm:h-64';

  return (
    <div className={`relative overflow-hidden ${CANVAS[accent]} ${height}`}>
      <svg
        viewBox="0 0 300 200"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        focusable="false"
        className="h-full w-full p-6"
      >
        <Shape />
      </svg>
    </div>
  );
}
