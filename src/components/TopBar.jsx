const LINKS = [
  { href: '#speed', label: 'Скорость' },
  { href: '#team', label: 'Команда' },
  { href: '#funnel', label: 'Воронка' },
  { href: '#staffing', label: 'Штат' },
];

export function TopBar({ onShowRecommendation }) {
  return (
    <div className="topbar">
      <div className="wrap">
        <strong>NovaSkill</strong>
        <nav aria-label="Разделы отчёта">
          {LINKS.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <button type="button" onClick={onShowRecommendation}>
          Рекомендация
        </button>
      </div>
    </div>
  );
}
