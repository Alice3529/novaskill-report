const formatter = (digits) => new Intl.NumberFormat('ru-RU', { maximumFractionDigits: digits });
const whole = formatter(0);
const decimal = formatter(1);
const pluralRules = new Intl.PluralRules('ru-RU');

export const formatDecimal = (value) => decimal.format(value);
export const formatPercent = (share) => `${whole.format(share * 100)} %`;

/** plural(5, ['менеджер', 'менеджера', 'менеджеров']) → «5 менеджеров» */
export const plural = (count, [one, few, many]) =>
  `${count} ${{ one, few }[pluralRules.select(count)] ?? many}`;

export const managers = (count) => plural(count, ['менеджер', 'менеджера', 'менеджеров']);
