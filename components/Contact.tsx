import { site, asset } from '@/data/site';
import { Arrow } from '@/components/Nav';

export default function Contact({ heading = 'Join or contact the team' }: { heading?: string }) {
  return (
    <section id="contact" className="section section--contact">
      <div className="shell">
        <div className="section-intro"><h2 className="section-title">{heading}</h2></div>
        <div className="contact-grid">
          <div className="contact-card contact-card--primary">
            <p className="eyebrow eyebrow--plain">Join</p>
            <h3 className="contact-title">Join the team</h3>
            <p>Any major, any year, no experience needed. Start with the one-minute interest form; the member application follows.</p>
            <div className="contact-actions">
              <a className="button button--primary" href={site.links.application}>Apply to the team <Arrow /></a>
              <a className="button button--ghost" href={site.links.interestForm}>Interest form</a>
            </div>
          </div>
          <div className="contact-card">
            <p className="eyebrow eyebrow--plain">Contact</p>
            <h3 className="contact-title">Email the team</h3>
            <p>Sponsorship, press, faculty or other MotoStudent teams: one inbox, read by the officers.</p>
            <a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
            <a className="text-link" href={asset(site.sponsorPacket)}>Sponsorship packet <Arrow /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
