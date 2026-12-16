import { useState } from 'react';
import { LAUNCH, STAFFING } from '../domain/data.js';
import { formatDecimal, formatPercent, managers } from '../domain/format.js';
import { plan, SCHEDULES, staffing } from '../domain/report.js';
import { LoadChart } from './LoadChart.jsx';
import { PeriodControl } from './PeriodControl.jsx';
import { Section } from './Section.jsx';

const SHIFT_RANGE = { min: 4, max: 14 };

const ADVICE = {
  deficit: 'Смена не успевает разобрать поток за день.',
  balance: 'Поток разобран, люди загружены без перегруза.',
  reserve: 'Есть запас на рост, болезни и всплески.',
};

function HiringPlan({ contacts }) {
  const steps = [
    {
      value: staffing.managersPerShift(contacts),
      title: 'в смене каждый день',
      text: `${formatDecimal(staffing.workloadHours(contacts))} ч работы по ${STAFFING.productiveHoursPerShift} ч на человека`,
    },
    {
      value: staffing.headcount(contacts, SCHEDULES.fiveTwo),
      title: 'в штате при графике 5/2',
      text: 'чтобы закрыть все 7 дней недели',
    },
    {
      value: staffing.headcountWithReserve(contacts, SCHEDULES.fiveTwo),
      title: 'в штате с резервом',
      text: `плюс ${formatPercent(STAFFING.reserveShare)} на отпуска, болезни и пики`,
    },
  ];

  return (
    <ol className="steps">
      {steps.map(({ value, title, text }) => (
        <li key={title}>
          <b>{value}</b>
          <strong>{title}</strong>
          <span>{text}</span>
        </li>
      ))}
    </ol>
  );
}

function Assumptions() {
  return (
    <details>
      <summary>Как посчитано и что мы допустили</summary>
      <ul>
        <li>
          В задании {STAFFING.workloadHoursPerDay} ч работы в день даны для текущего потока, мы
          взяли август. Для июня и июля часы пересчитаны пропорционально числу контактов.
        </li>
        <li>Баланс — загрузка от 85 до 100 %. Выше — дефицит, ниже — резерв.</li>
        <li>
          Размер резерва в данных не указан, {formatPercent(STAFFING.reserveShare)} — наше допущение.
        </li>
        <li>
          В задании указаны и 6 смен в неделю, и график 5/2. План построен на 5/2. При шести сменах
          в августе хватило бы {plan.baseSixOne} человек без резерва.
        </li>
        <li>
          В день запуска приходит в среднем {LAUNCH.averageContacts} контактов, на пике —{' '}
          {LAUNCH.peakContacts}. По той же норме это {plan.launchAverage} и {plan.launchPeak} человек
          в смене. Горячих заявок на пике — {LAUNCH.peakHotLeads}.
        </li>
      </ul>
    </details>
  );
}

export function StaffingSection({ period, onPeriodChange }) {
  const [shiftSize, setShiftSize] = useState(plan.perShift);
  const contacts = period.warmPerDay;
  const { hoursPerManager, utilization, status } = staffing.assess(contacts, shiftSize);

  return (
    <Section
      id="staffing"
      tone="panel"
      title="Сколько людей нужно в смене"
      lead="Двигайте ползунок: нагрузка и статус пересчитаются сразу."
    >
      <div className="card planner">
        <div className="planner-controls">
          <PeriodControl period={period} onChange={onPeriodChange} />
          <label className="slider">
            <span>
              В смене <b>{managers(shiftSize)}</b>
            </span>
            <input
              id="shift-size"
              type="range"
              {...SHIFT_RANGE}
              value={shiftSize}
              onChange={({ target }) => setShiftSize(Number(target.value))}
            />
          </label>
          <output htmlFor="shift-size" className={`status ${status.id}`}>
            <strong>{status.label}</strong>
            <b>{formatDecimal(hoursPerManager)} ч на человека</b>
            <span>
              Загрузка {formatPercent(utilization)}. {ADVICE[status.id]}
            </span>
          </output>
        </div>
        <LoadChart contacts={contacts} range={SHIFT_RANGE} selected={shiftSize} />
      </div>
      <HiringPlan contacts={contacts} />
      <Assumptions />
    </Section>
  );
}
