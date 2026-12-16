import { EVENING } from '../domain/data.js';
import { managers } from '../domain/format.js';
import { plan } from '../domain/report.js';

const STEPS = [
  {
    title: 'Пилот на горячих заявках',
    text: 'Нанять первых менеджеров, поставить их на вечер и отдать им часть горячих заявок. Остальное ведёт подрядчик.',
  },
  {
    title: 'Сравнение на одинаковых лидах',
    text: 'Сверить с подрядчиком долю ответов за 15 минут и полную оплату за 14 дней.',
  },
  {
    title: 'Полный переход',
    text: `Если свои отвечают быстрее и продают не хуже, довести штат до ${plan.total} человек. Подрядчика оставить на дни запусков.`,
  },
];

export function RecommendationDialog({ ref }) {
  const close = () => ref.current.close();
  const closeOnBackdrop = ({ target }) => target === ref.current && close();

  return (
    <dialog ref={ref} aria-labelledby="recommendation-title" onClick={closeOnBackdrop}>
      <div className="dialog-body">
        {/* Фокус на заголовке: иначе браузер прокрутит окно к кнопке внизу. */}
        <h2 id="recommendation-title" tabIndex={-1}>Переходить поэтапно</h2>
        <p>
          Нанять {managers(plan.total)}: {plan.base} закрывают график 5/2, ещё{' '}
          {plan.total - plan.base} — резерв. Большую часть смены ставить на {EVENING.label}.
        </p>
        <ol>
          {STEPS.map(({ title, text }) => (
            <li key={title}>
              <strong>{title}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ol>
        <p className="caution">
          <strong>Чего не хватает для финального решения.</strong> В данных нет стоимости подрядчика,
          зарплат и среднего чека. Окупаемость нужно посчитать до найма всей команды.
        </p>
        <button type="button" onClick={close}>
          Закрыть
        </button>
      </div>
    </dialog>
  );
}
