import Image from 'next/image';
import Link from 'next/link';
import { site, subteams, asset } from '@/data/site';

/** The six subteams as cards: a render of the system they own (from the master CAD) where there is one. */
export default function Team({ lap, full = false }: { lap?: string; full?: boolean }) {
  return (
    <section id="team">
      <div className="wrap">
        <p className="eyebrow">{lap && <span className="lap">{lap}</span>}The founding class</p>
        <h2>Six subteams, one bike</h2>
        <p className="lede">
          {site.interestCount} students raised their hands in the first week. Every subteam owns deliverables on
          the <Link href="/calendar/">regulation calendar</Link>, and the business and communications work is graded
          by the jury alongside the engineering.
        </p>
        <div className="grid g3">
          {subteams.map((t, n) => (
            <article key={t.name} className={`card team-card${t.open ? ' open' : ''}`}>
              <div className="team-art">
                {t.image
                  ? <Image src={asset(t.image)} alt={`${t.name}: render from the team's CAD model`} width={1320} height={720} />
                  : <span className="team-mark">{t.short}</span>}
                <span className="team-num">{String(n + 1).padStart(2, '0')}</span>
              </div>
              <div className="team-body">
                <h3>{t.name}</h3>
                <p>{t.blurb}</p>
                {full && <ul className="tags">{t.owns.map((o) => <li key={o}>{o}</li>)}</ul>}
              </div>
            </article>
          ))}
        </div>
        {!full && (
          <p className="more"><Link href="/team/">Everything each subteam owns →</Link></p>
        )}
      </div>
    </section>
  );
}
