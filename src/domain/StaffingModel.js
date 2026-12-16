/** Статусы упорядочены по убыванию загрузки; подходит первый, чей порог превышен. */
const LOAD_STATUSES = [
  { id: 'deficit', label: 'Дефицит', above: 1 },
  { id: 'balance', label: 'Баланс', above: 0.85 },
  { id: 'reserve', label: 'Резерв', above: -Infinity },
];

/** Защита от погрешности: 10 × 1,2 не должно округлиться до 13. */
const ceil = (value) => Math.ceil(value - 1e-9);

/** Переводит поток обращений в часы работы и численность отдела. */
export class StaffingModel {
  #hoursPerContact;
  #hoursPerShift;
  #operatingDays;
  #reserveShare;

  constructor({
    workloadHoursPerDay,
    contactsPerDay,
    productiveHoursPerShift,
    operatingDaysPerWeek,
    reserveShare,
  }) {
    this.#hoursPerContact = workloadHoursPerDay / contactsPerDay;
    this.#hoursPerShift = productiveHoursPerShift;
    this.#operatingDays = operatingDaysPerWeek;
    this.#reserveShare = reserveShare;
  }

  workloadHours(contacts) {
    return contacts * this.#hoursPerContact;
  }

  managersPerShift(contacts) {
    return ceil(this.workloadHours(contacts) / this.#hoursPerShift);
  }

  /** Сколько людей нанять, чтобы каждый день недели выходила полная смена. */
  headcount(contacts, shiftsPerWeek) {
    return ceil((this.managersPerShift(contacts) * this.#operatingDays) / shiftsPerWeek);
  }

  headcountWithReserve(contacts, shiftsPerWeek) {
    return ceil(this.headcount(contacts, shiftsPerWeek) * (1 + this.#reserveShare));
  }

  /** Сколько людей нужно одновременно, чтобы разобрать поток внутри окна. */
  managersInWindow(contacts, { share, from, to }) {
    return ceil((this.workloadHours(contacts) * share) / (to - from));
  }

  assess(contacts, managers) {
    const hoursPerManager = this.workloadHours(contacts) / managers;
    const utilization = hoursPerManager / this.#hoursPerShift;
    return {
      hoursPerManager,
      utilization,
      status: LOAD_STATUSES.find(({ above }) => utilization > above + 1e-9),
    };
  }
}
