import Image from 'next/image';
import Link from 'next/link';
import { site, sponsors, tiers, asset } from '@/data/site';
import { Arrow } from '@/components/Nav';

const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`${site.name} sponsorship`)}`;

/** Sponsors by tier (highest first), open tiers as empty slots, then the dark sponsor card. */
export default function Sponsors({ cta = true }: { cta?: boolean }) {
  const order = [...tiers].reverse();
  const taken = order.filter((t) => sponsors.some((s) => s.tier === t.name));
  const open = order.filter((t) => !sponsors.some((s) => s.tier === t.name));
  const partners = sponsors.filter((s) => s.tier === 'Partner');
  const Logo = ({ s }: { s: (typeof sponsors)[number] }) => {
    const inner = (
      <>
        <span className="sponsor-logo"><Image src={asset(s.logo)} alt="" width={320} height={160} /></span>
        <span className="sponsor-name">{s.name}{s.url && <span className="sponsor-arrow" aria-hidden="true">↗</span>}</span>
      </>
    );
    return <li>{s.url ? <a className="sponsor" href={s.url} target="_blank" rel="noopener noreferrer">{inner}</a> : <div className="sponsor">{inner}</div>}</li>;
  };
  return (
    <section id="sponsors" className="section section--alt">
      <div className="shell">
        <div className="section-intro">
          <h2 className="section-title">Our sponsors</h2>
          {sponsors.length === 0 && (
            <p className="section-lede">No one is on this wall yet. The first company on it backs the first Texas team ever to enter MotoStudent.</p>
          )}
        </div>
        {taken.map((t, i) => (
          <div key={t.name} className="sponsor-tier">
            <h3 className={`sponsor-tier-name${i === 0 ? ' is-title' : ''}`}>{t.name} sponsors</h3>
            <ul className={i === 0 ? 'sponsors-featured' : 'sponsors-grid'}>
              {sponsors.filter((s) => s.tier === t.name).map((s) => <Logo key={s.name} s={s} />)}
            </ul>
          </div>
        ))}
        {partners.length > 0 && (
          <div className="sponsor-tier">
            <h3 className="sponsor-tier-name">Partners</h3>
            <ul className="sponsors-grid">{partners.map((s) => <Logo key={s.name} s={s} />)}</ul>
          </div>
        )}
        {open.length > 0 && (
          <div className="sponsor-tier">
            <h3 className="sponsor-tier-name">{sponsors.length === 0 ? 'Sponsorship levels' : 'Open levels'}</h3>
            <ul className="sponsors-grid">
              {open.map((t) => (
                <li key={t.name}>
                  <a className="sponsor sponsor--empty" href={mailto}>
                    <span className="sponsor-logo">Your logo here</span>
                    <span className="sponsor-name">{t.name} · {t.amount}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        {cta && (
          <div className="sponsor-cta">
            <div>
              <h3 className="sponsor-cta-title">Sponsor {site.name}</h3>
              <p className="sponsor-cta-text">Our sponsorship packet has the details on partnering with the team. For anything else, email us directly.</p>
            </div>
            <div className="sponsor-cta-actions">
              <Link className="button button--primary" href="/sponsor/">Become a Sponsor <Arrow /></Link>
              <a className="button button--ghost" href={mailto}>Email the team</a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
