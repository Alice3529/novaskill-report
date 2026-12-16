import { EVENING, RESPONSE } from '../domain/data.js';
import { formatPercent } from '../domain/format.js';
import { plan } from '../domain/report.js';
import { Figures } from './Figures.jsx';
import { Section } from './Section.jsx';

const HOURS_IN_DAY = 24;
const AXIS_HOURS = [0, 6, 12, 18, 24];
const toPercent = (hour) => `${(hour / HOURS_IN_DAY) * 100}%`;

const RESPONSE_SHARES = [
  { id: 'fast', label: 'до 15 минут', share: RESPONSE.within15Minutes },
  {
    id: 'medium',
    label: 'от 15 минут до 3 рабочих часов',
    share: RESPONSE.within3Hours - RESPONSE.within15Minutes,
  },
  { id: 'slow', label: 'позже', share: 1 - RESPONSE.within3Hours },
];

function EveningStrip() {
  return (
    <figure className="card">
      <figcaption>Когда приходят контакты</figcaption>
      <div className="day-track">
        <i style={{ left: toPercent(EVENING.from), width: toPercent(EVENING.to - EVENING.from) }} />
      </div>
      <ol className="day-axis" aria-hidden="true">
        {AXIS_HOURS.map((hour) => (
          <li key={hour} style={{ left: toPercent(hour) }}>
            {hour}:00
          </li>
        ))}
      </ol>
      <p>
        <b>{formatPercent(EVENING.share)}</b> контактов приходит с {EVENING.label}. Чтобы разбирать
        их сразу, в августе в эти часы на линии нужно {plan.evening} человек.
      </p>
    </figure>
  );
}

function ResponseBar() {
  return (
    <figure className="card response">
      <figcaption>Когда клиент получает ответ</figcaption>
      <div className="response-bar" aria-hidden="true">
        {RESPONSE_SHARES.map(({ id, share }) => (
          <i key={id} className={id} style={{ flexGrow: share * 100 }} />
        ))}
      </div>
      <ul>
        {RESPONSE_SHARES.map(({ id, label, share }) => (
          <li key={id}>
            <i className={id} />
            <b>{formatPercent(share)}</b>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function SpeedSection() {
  return (
    <Section
      id="speed"
      title="Клиенты пишут вечером, а две трети ждут дольше трёх рабочих часов"
      lead="Скорость измерена за весь период, июнь–август, и от выбранного месяца не зависит."
    >
      <div className="split">
        <EveningStrip />
        <ResponseBar />
      </div>
      <Figures
        items={[
          { value: RESPONSE.median, label: 'медиана первого касания' },
          {
            value: formatPercent(RESPONSE.autoReplyFirst),
            label: 'входящих сообщений сначала получают только автоответ',
          },
        ]}
      />
    </Section>
  );
}
