import Icon from './Icon';
import Panel from './Panel';
import ProgressRing from './ProgressRing';
import SectionHeader from './SectionHeader';

/** GoalsCard — daily goal as a ring, plus the longest learning streak. */
export default function GoalsCard({ goals }) {
  const { daily, streak } = goals;
  const percent = Math.round((daily.done / daily.target) * 100);

  return (
    <Panel id="goals" aria-labelledby="goals-title" className="scroll-mt-10">
      <SectionHeader id="goals-title" title="Goals" hint="Your daily learning target" />

      <div className="mt-6 flex flex-col items-center text-center">
        <ProgressRing value={percent} size={96} stroke={8}>
          <Icon name="target" size={28} />
        </ProgressRing>
        <p className="type-small mt-4 text-muted">
          Daily goal:{' '}
          <span className="font-semibold text-foreground">
            {daily.done}/{daily.target} {daily.unit}
          </span>
        </p>
      </div>

      <div className="mt-5 border-t border-border pt-5 text-center">
        <p className="type-small text-muted">
          Your longest streak:{' '}
          <span className="font-semibold text-foreground">
            {streak.days} {streak.days === 1 ? 'Day' : 'Days'}
          </span>
        </p>
        <p className="type-caption mt-1">({streak.range})</p>
        <a
          href="#goals"
          className="type-small mt-3 inline-block font-medium underline decoration-border-strong underline-offset-4 transition-colors duration-fast ease-standard hover:decoration-foreground"
        >
          See detail
        </a>
      </div>
    </Panel>
  );
}
