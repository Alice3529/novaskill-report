import { PERIODS } from '../domain/data.js';

/** Столбцы по месяцам для одного показателя. Выбранный месяц выделен цветом. */
export function PeriodColumns({ title, metric, activeId, tone }) {
  const max = Math.max(...PERIODS.map((period) => period[metric]));

  return (
    <figure className={`columns ${tone}`}>
      <figcaption>{title}</figcaption>
      <ol>
        {PERIODS.map(({ id, label, [metric]: value }) => (
          <li key={id} className={id === activeId ? 'active' : undefined}>
            <b>{value}</b>
            <div>
              <i style={{ height: `${(value / max) * 100}%` }} />
            </div>
            <span>{label}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
