import { describe, expect, it } from 'vitest';
import { funnels, plan, staffing } from '../src/domain/report.js';

describe('StaffingModel', () => {
  it('считает план на текущий поток', () => {
    expect(staffing.workloadHours(176)).toBe(48);
    expect(plan).toEqual({
      perShift: 7,
      base: 10,
      baseSixOne: 9,
      total: 12,
      evening: 8,
      launchAverage: 17,
      launchPeak: 27,
    });
  });

  it.each([
    [6, 'deficit'],
    [7, 'balance'],
    [8, 'balance'],
    [9, 'reserve'],
  ])('%i в смене → %s', (managers, status) => {
    expect(staffing.assess(176, managers).status.id).toBe(status);
  });
});

describe('Funnel', () => {
  it('находит самый большой отсев', () => {
    expect(funnels.warm.biggestDrop()).toMatchObject({ lost: 46, to: { per100: 18 } });
    expect(funnels.hot.biggestDrop()).toMatchObject({ lost: 21, to: { per100: 61 } });
  });

  it('пересчитывает этапы на поток', () => {
    expect(funnels.warm.forVolume(176).at(-1).count).toBeCloseTo(12.32);
  });
});
