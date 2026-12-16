import { LAUNCH } from '../domain/data.js';
import { plan } from '../domain/report.js';

export function Decision({ onShowRecommendation }) {
  return (
    <section className="wrap decision">
      <svg viewBox="0 0 400 320" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
        <path className="shape-back" d="M150 320 235 72q14-34 48-22l34 12q26 10 30 40l38 218Z" />
        <path className="shape-front" d="M400 20v300H190L92 214q-26-30 8-52Z" />
      </svg>
      <div>
        <h2>Свои люди на каждый день, подрядчик на запуски</h2>
        <p>
          Штат в {plan.total} человек закрывает обычный поток и вечерний пик. На {LAUNCH.days} дня
          запуска нужно до {plan.launchPeak} человек в смене, держать их постоянно незачем.
        </p>
        <button type="button" onClick={onShowRecommendation}>
          Показать рекомендацию
        </button>
      </div>
    </section>
  );
}
