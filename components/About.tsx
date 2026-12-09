import Image from 'next/image';
import { about, stats, photos, asset } from '@/data/site';

export default function About() {
  const p = photos.find((x) => x.src.includes('motorland')) ?? photos[0];
  return (
    <section id="about" className="section section--alt section--about">
      <div className="shell">
        <div className="about-head">
          <h2 className="section-title">Who we are</h2>
          <p className="statement">{about.statement}</p>
        </div>
        <div className="about-grid">
          {p && (
            <figure className="about-photo">
              <Image src={asset(p.src)} alt={p.alt} width={1600} height={1066} />
              <figcaption>
                {p.alt}.{' '}
                {p.source ? <a href={p.source} target="_blank" rel="noopener noreferrer">{p.credit}</a> : p.credit}
              </figcaption>
            </figure>
          )}
          <div className="about-copy">
            {about.body.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
            <div className="about-pair">
              <div><h3>Mission</h3><p>{about.mission}</p></div>
              <div><h3>Core belief</h3><p>{about.belief}</p></div>
            </div>
          </div>
        </div>
        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label} className="stat"><dt>{s.label}</dt><dd>{s.value}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
