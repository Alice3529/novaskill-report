/** Горизонтальные столбцы от общей базовой линии. rows: { label, value, text, note?, accent? } */
export function BarList({ rows, max }) {
  return (
    <ul className="bars">
      {rows.map(({ label, value, text, note, accent }) => (
        <li key={label}>
          <span>{label}</span>
          <span className="bar-track">
            <i className={accent ? 'accent' : undefined} style={{ width: `${(value / max) * 100}%` }} />
          </span>
          <b>{text}</b>
          {note && <small>{note}</small>}
        </li>
      ))}
    </ul>
  );
}
