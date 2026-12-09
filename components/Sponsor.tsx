import { site, tiers, hasLink, asset } from '@/data/site';

/** The Sponsor page: the packet, the tiers, and what in-kind support is worth. */
export default function Sponsor() {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`${site.name} sponsorship`)}`;
  return (
    <section id="sponsor" className="section">
      <div className="shell">
        <h2 className="section-title">Put your name on the first one</h2>
        <p className="section-lede">
          A first-cycle MotoStudent programme runs to roughly {site.programCost} across three semesters, most
          of it raised from industry. In return: your mark on a prototype racing motorcycle photographed at a
          Grand Prix circuit, and first access to the students who built it.
        </p>
        <div className="sponsor-cta">
          <div>
            <h3 className="sponsor-cta-title">Sponsor packet · 2026–27</h3>
            <p className="sponsor-cta-text">
              Three partnership levels, what each one puts on the bike and in front of the students, the budget,
              and the calendar. Six pages.
            </p>
          </div>
          <div className="sponsor-cta-actions">
            <a className="button button--primary" href={asset(site.sponsorPacket)} download>Download the packet (PDF)</a>
            <a className="button button--ghost" href={mailto}>Talk to us</a>
          </div>
        </div>
        <ul className="tier-cards">
          {[...tiers].reverse().map((t) => (
            <li key={t.name} className={'lead' in t && t.lead ? 'is-lead' : undefined}>
              <p className="eyebrow">{t.name}</p>
              <p className="tier-amount">{t.amount}</p>
              <ul className="ticks">{t.perks.map((p) => <li key={p}>{p}</li>)}</ul>
            </li>
          ))}
        </ul>
        <p className="note">
          In-kind support — machining, raw stock, composites, suspension components, software seats, dyno or
          track time — is credited at full market value in our official budget, and is often worth more to us
          than cash.
        </p>
        {hasLink(site.links.donate) && (
          <div className="button-row">
            <a className="button button--ghost-dark" href={site.links.donate}>Donate</a>
          </div>
        )}
      </div>
    </section>
  );
}
