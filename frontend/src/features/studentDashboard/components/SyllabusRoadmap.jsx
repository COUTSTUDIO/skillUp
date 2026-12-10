import Panel from './Panel';
import RoadmapItem from './RoadmapItem';
import SectionHeader from './SectionHeader';

/** Syllabus progress remains independent from attendance-based course progress. */
export default function SyllabusRoadmap({ syllabus = [], outcomes = [] }) {
  return (
    <section aria-labelledby="syllabus-roadmap-title">
      <SectionHeader id="syllabus-roadmap-title" title="Syllabus roadmap" />
      <Panel className="mt-4">
        {syllabus.length ? (
          <ol className="list-none p-0">
            {syllabus.map((item, index) => (
              <RoadmapItem
                key={item.id ?? item.title}
                item={item}
                isLast={index === syllabus.length - 1}
              />
            ))}
          </ol>
        ) : (
          <p className="type-small text-muted">
            The Java Core syllabus will appear here once it has been provided.
          </p>
        )}
      </Panel>
      {outcomes.length > 0 && (
        <Panel className="mt-4">
          <h3 className="font-display text-body font-semibold tracking-[var(--tracking-heading)]">Course outcomes</h3>
          <ul className="mt-3 grid list-disc gap-x-8 gap-y-2 pl-5 sm:grid-cols-2">
            {outcomes.map((outcome) => (
              <li key={outcome} className="type-small text-muted">{outcome}</li>
            ))}
          </ul>
        </Panel>
      )}
    </section>
  );
}
