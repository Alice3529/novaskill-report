import { PERIODS } from '../domain/data.js';
import { SegmentedControl } from './SegmentedControl.jsx';

export function PeriodControl({ period, onChange }) {
  return (
    <SegmentedControl legend="Период" options={PERIODS} value={period.id} onChange={onChange} />
  );
}
