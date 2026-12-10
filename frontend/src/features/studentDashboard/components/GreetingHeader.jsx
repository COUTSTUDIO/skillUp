import { useMemo } from 'react';
import Icon from './Icon';

const TILE = {
  primary: 'bg-primary-tint',
  secondary: 'bg-secondary-tint',
  pink: 'bg-pink-tint',
  yellow: 'bg-yellow-tint',
};

function getGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

/**
 * GreetingHeader — time-aware greeting on the left, the student's headline
 * numbers as compact chips on the right.
 */
export default function GreetingHeader({ name, pending = 0, stats }) {
  const greeting = useMemo(() => getGreeting(), []);
  const firstName = name.split(' ')[0];

  return (
    <section
      id="home"
      aria-labelledby="greeting-title"
      className="flex scroll-mt-10 flex-col gap-6 pt-10 lg:flex-row lg:items-end lg:justify-between"
    >
      <div>
        <h1 id="greeting-title" className="type-h3">
          {greeting}, {firstName} <span aria-hidden="true">👋</span>
        </h1>
        <p className="type-small mt-2 text-muted">
          Welcome to SkillUp
          {pending > 0
            ? ` — you have ${pending} pending ${pending === 1 ? 'assignment' : 'assignments'}.`
            : ', check your priority learning.'}
        </p>
      </div>

      <ul className="flex flex-wrap gap-3">
        {stats.map((stat) => (
          <li
            key={stat.id}
            className="flex min-w-[9.5rem] flex-1 items-center gap-3 rounded-md border border-border bg-background px-4 py-3 lg:flex-none"
          >
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-foreground ${TILE[stat.accent]}`}>
              <Icon name={stat.icon} size={18} />
            </span>
            <div className="min-w-0">
              <p className="type-numeric text-body font-semibold leading-tight">{stat.value}</p>
              <p className="type-caption leading-tight">{stat.label}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
