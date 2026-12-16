/** tone: plain — на белом фоне, panel — на лавандовой плашке */
export function Section({ id, title, lead, tone = 'plain', children }) {
  return (
    <section id={id} className={`wrap ${tone}`}>
      <header className="section-head">
        <h2>{title}</h2>
        <p>{lead}</p>
      </header>
      {children}
    </section>
  );
}
