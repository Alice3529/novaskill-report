import { CURRENT_PERIOD, EVENING, FUNNELS, LAUNCH, STAFFING } from './data.js';
import { Funnel } from './Funnel.js';
import { StaffingModel } from './StaffingModel.js';

export const SCHEDULES = { fiveTwo: 5, sixOne: 6 };

export const staffing = new StaffingModel({
  ...STAFFING,
  contactsPerDay: CURRENT_PERIOD.warmPerDay,
});

export const funnels = {
  warm: new Funnel(FUNNELS.warm),
  hot: new Funnel(FUNNELS.hot),
};

const contacts = CURRENT_PERIOD.warmPerDay;

/** План под текущий поток: на нём держится итоговая рекомендация. */
export const plan = {
  perShift: staffing.managersPerShift(contacts),
  base: staffing.headcount(contacts, SCHEDULES.fiveTwo),
  baseSixOne: staffing.headcount(contacts, SCHEDULES.sixOne),
  total: staffing.headcountWithReserve(contacts, SCHEDULES.fiveTwo),
  evening: staffing.managersInWindow(contacts, EVENING),
  launchAverage: staffing.managersPerShift(LAUNCH.averageContacts),
  launchPeak: staffing.managersPerShift(LAUNCH.peakContacts),
};
