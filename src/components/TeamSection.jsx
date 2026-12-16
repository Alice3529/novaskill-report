import { CONTRACTOR, STAFFING } from '../domain/data.js';
import { formatDecimal } from '../domain/format.js';
import { BarList } from './BarList.jsx';
import { Figures } from './Figures.jsx';
import { Section } from './Section.jsx';

const { staff, managersPerShift, activeHoursPerManager } = CONTRACTOR;
const activeHours = managersPerShift * activeHoursPerManager;

const HOURS = [
  { label: 'Активность команды подрядчика', value: activeHours },
  { label: 'Нужно на текущий поток', value: STAFFING.workloadHoursPerDay, accent: true },
].map((row) => ({ ...row, text: `${formatDecimal(row.value)} ч` }));

const TEAM = [
  { value: staff, label: 'менеджеров в штате подрядчика' },
  { value: formatDecimal(managersPerShift), label: 'менеджера в среднем в смене' },
  { value: `${formatDecimal(activeHoursPerManager)} ч`, label: 'активности на менеджера в день' },
  { value: CONTRACTOR.callsPerManager, label: 'попыток звонка на менеджера в день' },
  { value: CONTRACTOR.messagesPerManager, label: 'сообщений на менеджера в день' },
  { value: `${CONTRACTOR.phoneMinutesPerManager} мин`, label: 'на телефоне в день, включая гудки' },
];

export function TeamSection() {
  return (
    <Section
      id="team"
      tone="panel"
      title="Часов у подрядчика хватает, дело в организации"
      lead="Команда активна дольше, чем требует поток. Добавить людей в ту же схему мало: нужно сдвинуть смены на вечер и контролировать скорость ответа."
    >
      <BarList rows={HOURS} max={activeHours} />
      <p className="note">
        Часы в день. Активность — это {formatDecimal(managersPerShift)} менеджера по{' '}
        {formatDecimal(activeHoursPerManager)} ч; не вся она обязательно полезная работа.
      </p>
      <Figures items={TEAM} />
    </Section>
  );
}
