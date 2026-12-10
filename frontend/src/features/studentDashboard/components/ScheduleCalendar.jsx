import Panel from './Panel';
import SectionHeader from './SectionHeader';

/** ScheduleCalendar — today's sessions, time first, then title and room. */
export default function ScheduleCalendar({ slots }) {
  return (
    <Panel id="schedule" aria-labelledby="schedule-title" className="scroll-mt-10">
      <SectionHeader id="schedule-title" title="Today's schedule" hint="Your sessions for today" />

      <ul className="mt-4 space-y-3">
        {slots.map((slot) => (
          <li key={slot.id} className="flex items-center gap-4">
            <span className="type-caption w-[4.75rem] shrink-0 rounded-md bg-primary-wash py-2 text-center font-medium text-foreground">
              {slot.time}
            </span>
            <div className="min-w-0">
              <p className="type-small truncate font-medium">{slot.title}</p>
              <p className="type-caption">{slot.room}</p>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
