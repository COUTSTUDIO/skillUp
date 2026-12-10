import Icon from './Icon';

const CARD =
  'flex items-center gap-4 rounded-md border border-border bg-background px-4 py-3.5 transition-colors duration-fast ease-standard';

function CardBody({ item, linked }) {
  return (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-pill bg-surface text-foreground">
        <Icon name={item.icon} size={18} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="type-numeric block text-h3 font-semibold leading-none">{item.value}</span>
        <span className="type-caption mt-1 block">{item.label}</span>
      </span>
      {linked && (
        <Icon
          name="arrowRight"
          size={18}
          className="text-foreground transition-transform duration-normal ease-standard group-hover:translate-x-0.5"
        />
      )}
    </>
  );
}

/**
 * OverviewCards — headline numbers at the top of the right rail. An item with
 * an `href` becomes a link (with an arrow); one without is a plain card.
 */
export default function OverviewCards({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.id}>
          {item.href ? (
            <a href={item.href} className={`group hover:border-border-strong ${CARD}`}>
              <CardBody item={item} linked />
            </a>
          ) : (
            <div className={CARD}>
              <CardBody item={item} linked={false} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}