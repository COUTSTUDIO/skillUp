import Icon from './Icon';
import Panel from './Panel';
import SectionHeader from './SectionHeader';

const ACTIVITY = {
  grade: { icon: 'chartUp', tile: 'bg-primary-tint' },
  submission: { icon: 'check', tile: 'bg-secondary-tint' },
  announcement: { icon: 'megaphone', tile: 'bg-yellow-tint' },
};

/** RecentActivity — the latest grades, submissions and announcements. */
export default function RecentActivity({ activities }) {
  return (
    <Panel aria-labelledby="activity-title">
      <SectionHeader id="activity-title" title="Recent activity" hint="Latest updates across your courses" />

      <ul className="mt-4 space-y-3">
        {activities.map((activity) => {
          const style = ACTIVITY[activity.type] ?? ACTIVITY.announcement;
          return (
            <li key={activity.id} className="flex items-start gap-3">
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-foreground ${style.tile}`}>
                <Icon name={style.icon} size={16} />
              </span>
              <div className="min-w-0">
                <p className="type-small">{activity.text}</p>
                <p className="type-caption">{activity.time}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
