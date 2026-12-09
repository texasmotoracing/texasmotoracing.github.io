import { phases, series } from '@/data/site';

export default function Competition() {
  return (
    <section id="competition" className="section">
      <div className="shell">
        <h2 className="section-title">Design it. Build it. Race it.</h2>
        <p className="section-lede">
          MotoStudent is the international engineering competition for prototype racing motorcycles, run by
          the Moto Engineering Foundation under FIM sanction. Every team gets the same component kit and the
          same eighteen months, then is judged in two independent phases. The rules require that registered
          students do all of the design, assembly and manufacturing — no professional engineers or mechanics
          touch the bike.
        </p>
        <dl className="stats">
          {series.figures.map((f) => (
            <div key={f.label} className="stat">
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <p className="note">Source: {series.source}</p>
        <div className="contact-grid phases">
          {[phases.ms1, phases.ms2].map((ph) => (
            <div key={ph.tag} className="contact-card">
              <p className="eyebrow">{ph.tag}</p>
              <ul className="ticks">{ph.items.map((i) => <li key={i}>{i}</li>)}</ul>
              {ph === phases.ms2 && <p className="note">{phases.ms2.note}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
