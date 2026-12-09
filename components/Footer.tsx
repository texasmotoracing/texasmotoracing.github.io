import Image from 'next/image';
import Link from 'next/link';
import { site, asset, hasLink, sections } from '@/data/site';

export default function Footer() {
  const follow = [['Instagram', site.links.instagram], ['LinkedIn', site.links.linkedin]].filter(([, url]) => hasLink(url));
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <Image src={asset('/logos/bike.png')} alt={site.name} width={1172} height={451} />
            <p className="footer-tagline">The MotoStudent team at {site.university}.</p>
            <a className="footer-email" href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <div className="footer-links">
            <h2 className="footer-heading">Explore</h2>
            <ul>{sections.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </div>
          <div className="footer-links">
            <h2 className="footer-heading">More</h2>
            <ul>
              <li><Link href="/competition/">The competition</Link></li>
              <li><Link href="/calendar/">Regulation calendar</Link></li>
              <li><a href={asset(site.sponsorPacket)}>Sponsorship packet</a></li>
              <li><a href={site.links.application}>Team application</a></li>
              {hasLink(site.links.donate) && <li><a href={site.links.donate}>Donate</a></li>}
            </ul>
          </div>
          <div className="footer-links">
            <h2 className="footer-heading">Follow</h2>
            <ul>
              {follow.map(([label, url]) => <li key={label}><a href={url}>{label}</a></li>)}
              <li><Link href="/contact/">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <p>© {new Date().getFullYear()} {site.name}, Austin, Texas.</p>
          <p>A student organisation at {site.university}; it does not speak for the university. Not affiliated with or endorsed by the Moto Engineering Foundation.</p>
        </div>
      </div>
    </footer>
  );
}
