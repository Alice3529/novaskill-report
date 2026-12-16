/** Исходные цифры из задания. Расчётов здесь нет. */

export const PERIODS = [
  { id: 'june', label: 'Июнь', warmPerDay: 92, hotPerDay: 9 },
  { id: 'july', label: 'Июль', warmPerDay: 127, hotPerDay: 14 },
  { id: 'august', label: 'Август', warmPerDay: 176, hotPerDay: 18 },
];

/** «Текущий поток» из допущений: последний месяц наблюдения. */
export const CURRENT_PERIOD = PERIODS.at(-1);

export const LAUNCH = { averageContacts: 420, peakContacts: 690, peakHotLeads: 86, days: 2 };

export const EVENING = { share: 0.64, from: 18.5, to: 22.5, label: '18:30–22:30' };

export const CONTRACTOR = {
  staff: 12,
  managersPerShift: 9.2,
  callsPerManager: 96,
  messagesPerManager: 118,
  phoneMinutesPerManager: 128,
  activeHoursPerManager: 6.2,
};

export const RESPONSE = {
  median: '8 ч 40 мин',
  within15Minutes: 0.06,
  within3Hours: 0.34,
  autoReplyFirst: 0.65,
};

export const FUNNELS = {
  warm: {
    label: 'Тёплые контакты',
    volumeKey: 'warmPerDay',
    stages: [
      { label: 'Обратились', per100: 100 },
      { label: 'Начали диалог', per100: 64 },
      { label: 'Оформили заказ или внесли деньги', per100: 18 },
      { label: 'Полностью оплатили за 14 дней', per100: 7 },
    ],
  },
  hot: {
    label: 'Горячие заявки',
    volumeKey: 'hotPerDay',
    stages: [
      { label: 'Обратились', per100: 100 },
      { label: 'Начали диалог', per100: 82 },
      { label: 'Оформили заказ или внесли деньги', per100: 61 },
      { label: 'Полностью оплатили за 14 дней', per100: 43 },
    ],
  },
};

export const STAFFING = {
  workloadHoursPerDay: 48,
  productiveHoursPerShift: 7,
  operatingDaysPerWeek: 7,
  /** Наше допущение: в задании размер резерва не указан. */
  reserveShare: 0.2,
};
