'use client';
import Image from 'next/image';
import { useState } from 'react';
import { site, subteams, asset } from '@/data/site';

/** Numbered subteam list with a sticky detail panel: a CAD render where we have one, the name otherwise. */
export default function Subteams({ heading = 'Subteams' }: { heading?: string }) {
  const [i, setI] = useState(0);
  const t = subteams[i];
  const num = (n: number) => String(n + 1).padStart(2, '0');
  return (
    <section id="subteams" className="section section--alt section--teams">
      <div className="shell">
        <h2 className="teams-title">{heading}</h2>
        <div className="teams" style={{ ['--rows' as string]: subteams.length }}>
          {subteams.map((s, n) => (
            <div key={s.name} className="teams-item">
              <h3 className="teams-heading">
                <button type="button" className="teams-button" aria-expanded={n === i} aria-controls="teams-detail" onClick={() => setI(n)}>
                  <span className="teams-num">{num(n)}</span>
                  <span className="teams-name">{s.name}</span>
                  <span className="teams-desc">{s.blurb}</span>
                </button>
              </h3>
            </div>
          ))}
          <div className="teams-detail" id="teams-detail" key={t.name}>
            <div className="teams-media">
              {t.image
                ? <Image src={asset(t.image)} alt={`${t.name}: render from the team's CAD model`} width={1320} height={720} />
                : (
                  <div className="teams-mark">
                    <span className="teams-mark-num">{num(i)}</span>
                    <span className="teams-mark-name">{t.short}</span>
                  </div>
                )}
            </div>
            <p className="teams-details">{t.blurb}</p>
            <ul className="teams-owns">{t.owns.map((o) => <li key={o}>{o}</li>)}</ul>
            {t.open && <p className="teams-caption">Lead role open · <a href={site.links.application}>Apply</a></p>}
          </div>
        </div>
      </div>
    </section>
  );
}
