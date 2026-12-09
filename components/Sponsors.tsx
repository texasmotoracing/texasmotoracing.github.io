import Image from 'next/image';
import { site, sponsors, tiers, asset } from '@/data/site';

const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`${site.name} sponsorship`)}`;

/**
 * Sponsor wall, highest tier first. With no sponsors yet it shows an invitation to be the first,
 * and every level still open shows as an empty slot.
 */
export default function Sponsors({ lap }: { lap?: string; cta?: boolean }) {
  const order = [...tiers].reverse();
  const taken = order.filter((t) => sponsors.some((s) => s.tier === t.name));
  const open = order.filter((t) => !sponsors.some((s) => s.tier === t.name));
  const partners = sponsors.filter((s) => s.tier === 'Partner');
  const Logo = ({ s }: { s: (typeof sponsors)[number] }) => {
    const logo = <Image src={asset(s.logo)} alt={s.name} width={320} height={160} />;
    return s.url
      ? <a className="logo" href={s.url} target="_blank" rel="noopener noreferrer">{logo}</a>
      : <div className="logo">{logo}</div>;
  };
  return (
    <section id="sponsors" className="alt">
      <div className="wrap">
        {sponsors.length === 0 ? (
          <div className="first">
            <p className="eyebrow">{lap && <span className="lap">{lap}</span>}Our sponsors</p>
            <h2>This wall is empty.<br /><em>Your name goes first.</em></h2>
            <p className="lede">
              The first company on it backs the first Texas team ever to enter MotoStudent — before anyone else
              has seen the bike.
            </p>
            <div className="btns"><a className="btn" href={mailto}>Become the first sponsor</a></div>
          </div>
        ) : (
          <>
            <p className="eyebrow">{lap && <span className="lap">{lap}</span>}Our sponsors</p>
            <h2>Built with</h2>
          </>
        )}
        {taken.map((t) => (
          <div key={t.name} className="tier-row">
            <h3 className="tier-label">{t.name}</h3>
            <div className="logos">{sponsors.filter((s) => s.tier === t.name).map((s) => <Logo key={s.name} s={s} />)}</div>
          </div>
        ))}
        {partners.length > 0 && (
          <div className="tier-row">
            <h3 className="tier-label">Partners</h3>
            <div className="logos">{partners.map((s) => <Logo key={s.name} s={s} />)}</div>
          </div>
        )}
        {open.length > 0 && (
          <div className="tier-row">
            <h3 className="tier-label">{sponsors.length === 0 ? 'Levels' : 'Open levels'}</h3>
            <div className="logos">
              {open.map((t) => (
                <a key={t.name} className="logo empty" href={mailto}>
                  <span>Your logo here</span>
                  <small>{t.name} · {t.amount}</small>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
