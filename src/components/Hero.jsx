import { RESPONSE } from '../domain/data.js';
import { formatDecimal, managers } from '../domain/format.js';
import { plan, staffing } from '../domain/report.js';
import { Figures } from './Figures.jsx';
import { PeriodColumns } from './PeriodColumns.jsx';
import { PeriodControl } from './PeriodControl.jsx';

function PeriodDashboard({ period, onPeriodChange }) {
  const { id, warmPerDay, hotPerDay } = period;

  return (
    <div className="dashboard">
      <PeriodControl period={period} onChange={onPeriodChange} />
      <div aria-live="polite">
        <Figures
          items={[
            { value: warmPerDay, label: 'тёплых контактов в день' },
            { value: hotPerDay, label: 'горячих заявок в день' },
            { value: formatDecimal(warmPerDay / hotPerDay), label: 'контакта на горячую заявку' },
            { value: staffing.managersPerShift(warmPerDay), label: 'человек нужно в смене' },
          ]}
        />
      </div>
      <div className="dashboard-charts">
        <PeriodColumns title="Тёплые контакты" metric="warmPerDay" activeId={id} tone="blue" />
        <PeriodColumns title="Горячие заявки" metric="hotPerDay" activeId={id} tone="violet" />
      </div>
    </div>
  );
}

export function Hero({ period, onPeriodChange, onShowRecommendation }) {
  return (
    <header className="hero wrap">
      <div className="hero-text">
        <h1>
          Свой отдел продаж нужен: <em>{managers(plan.total)}</em> и переход через пилот
        </h1>
        <p>
          Подрядчику хватает людей, но не скорости: половина клиентов ждёт первого ответа дольше{' '}
          {RESPONSE.median}, а поток за лето почти удвоился.
        </p>
        <div className="actions">
          <button type="button" onClick={onShowRecommendation}>
            Показать рекомендацию
          </button>
          <a className="button-outline" href="#staffing">
            Рассчитать штат
          </a>
        </div>
      </div>
      <PeriodDashboard period={period} onPeriodChange={onPeriodChange} />
    </header>
  );
}
