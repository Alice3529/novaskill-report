import { STAFFING } from '../domain/data.js';
import { formatDecimal, managers } from '../domain/format.js';
import { staffing } from '../domain/report.js';

const NORM = STAFFING.productiveHoursPerShift;

/** Нагрузка на человека при каждом размере смены. Значения дублирует статус рядом. */
export function LoadChart({ contacts, range: { min, max }, selected }) {
  const loads = Array.from({ length: max - min + 1 }, (_, i) => {
    const size = min + i;
    return { size, ...staffing.assess(contacts, size) };
  });
  const top = Math.max(NORM, ...loads.map(({ hoursPerManager }) => hoursPerManager));
  const toHeight = (hours) => `${(hours / top) * 100}%`;

  return (
    <figure className="load" aria-hidden="true">
      <figcaption>Часов работы на менеджера при разном размере смены</figcaption>
      <div className="load-plot">
        {loads.map(({ size, hoursPerManager, status }) => (
          <i
            key={size}
            className={`${status.id} ${size === selected ? 'active' : ''}`}
            style={{ height: toHeight(hoursPerManager) }}
            title={`${managers(size)}: ${formatDecimal(hoursPerManager)} ч, ${status.label.toLowerCase()}`}
          />
        ))}
        <span className="norm" style={{ bottom: toHeight(NORM) }}>
          <em>норма {NORM} ч</em>
        </span>
      </div>
      <ol>
        {loads.map(({ size }) => (
          <li key={size} className={size === selected ? 'active' : undefined}>
            {size}
          </li>
        ))}
      </ol>
    </figure>
  );
}
