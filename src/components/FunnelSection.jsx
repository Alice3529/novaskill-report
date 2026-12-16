import { useState } from 'react';
import { FUNNELS } from '../domain/data.js';
import { formatDecimal } from '../domain/format.js';
import { funnels } from '../domain/report.js';
import { BarList } from './BarList.jsx';
import { Section } from './Section.jsx';
import { SegmentedControl } from './SegmentedControl.jsx';

const OPTIONS = Object.entries(FUNNELS).map(([id, { label }]) => ({ id, label }));
const paymentRatio = funnels.hot.paidPer100 / funnels.warm.paidPer100;

export function FunnelSection({ period }) {
  const [type, setType] = useState('warm');
  const funnel = funnels[type];
  const drop = funnel.biggestDrop();

  const rows = funnel.forVolume(period[FUNNELS[type].volumeKey]).map(({ label, per100, count }) => ({
    label,
    value: per100,
    text: per100,
    note: `≈ ${formatDecimal(count)} в день`,
    accent: label === drop.to.label,
  }));

  return (
    <Section
      id="funnel"
      title={`Горячие заявки полностью оплачивают в ${formatDecimal(paymentRatio)} раза чаще, чем тёплые контакты`}
      lead="Поэтому новый отдел должен отвечать горячим первым."
    >
      <SegmentedControl legend="Воронка" options={OPTIONS} value={type} onChange={setType} />
      <div className="card" aria-live="polite">
        <BarList rows={rows} max={100} />
        <p className="note">
          Из 100 обращений; в день — по потоку за {period.label.toLowerCase()}. Самый большой отсев,{' '}
          {drop.lost} из 100, перед этапом «{drop.to.label.toLowerCase()}».
        </p>
      </div>
    </Section>
  );
}
