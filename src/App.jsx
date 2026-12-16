import { useRef, useState } from 'react';
import { Decision } from './components/Decision.jsx';
import { FunnelSection } from './components/FunnelSection.jsx';
import { Hero } from './components/Hero.jsx';
import { RecommendationDialog } from './components/RecommendationDialog.jsx';
import { SpeedSection } from './components/SpeedSection.jsx';
import { StaffingSection } from './components/StaffingSection.jsx';
import { TeamSection } from './components/TeamSection.jsx';
import { TopBar } from './components/TopBar.jsx';
import { CURRENT_PERIOD, PERIODS } from './domain/data.js';

export function App() {
  const [periodId, setPeriodId] = useState(CURRENT_PERIOD.id);
  const dialogRef = useRef(null);

  const period = PERIODS.find(({ id }) => id === periodId);
  const openRecommendation = () => dialogRef.current.showModal();

  return (
    <>
      <TopBar onShowRecommendation={openRecommendation} />
      <Hero period={period} onPeriodChange={setPeriodId} onShowRecommendation={openRecommendation} />
      <main>
        <SpeedSection />
        <TeamSection />
        <FunnelSection period={period} />
        <StaffingSection period={period} onPeriodChange={setPeriodId} />
        <Decision onShowRecommendation={openRecommendation} />
      </main>
      <RecommendationDialog ref={dialogRef} />
    </>
  );
}
