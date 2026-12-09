import Image from 'next/image';
import { site, membership, asset } from '@/data/site';

export default function Join() {
  return (
    <section id="join" className="section">
      <div className="shell join">
        <div>
          <h2 className="section-title">No experience required. Follow-through is.</h2>
          <p className="section-lede">
            Most of us have never ridden a motorcycle. What we need is people who finish what they start,
            across three semesters — from any major. The business, finance and technical-writing work is
            graded, not support work.
          </p>
          <p>
            Start with the interest form. About a minute, and it is not an application — it puts you on the
            list for the info session and the full application.
          </p>
          <div className="button-row">
            <a className="button button--primary" href={site.links.interestForm}>Interest form <span aria-hidden="true">→</span></a>
            <a className="button button--ghost-dark" href={site.links.application}>Member application</a>
          </div>
          <dl className="facts">
            {membership.map((m) => (
              <div key={m.k}>
                <dt>{m.k}</dt>
                <dd>{m.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="studio-art">
          <Image src={asset('/logos/speed.png')} alt="" width={700} height={700} />
        </div>
      </div>
    </section>
  );
}
