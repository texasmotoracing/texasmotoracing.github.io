import Image from 'next/image';
import Link from 'next/link';
import { site, asset } from '@/data/site';
import { Arrow } from '@/components/Nav';

/** Two studio renders of the bike with the two calls to action, as on longhornbajaracing.com. */
export default function Studio() {
  return (
    <section id="studio" className="section section--studio">
      <div className="shell studio">
        <div className="studio-row">
          <figure className="studio-art">
            <Image src={asset('/renders/studio-rear.jpg')} alt="Studio render of the bike from the rear left" width={2000} height={1500} />
          </figure>
          <div className="studio-copy">
            <h2 className="studio-title">Help build the first one</h2>
            <p>Members take the bike from concept and CAD through analysis, fabrication, testing, and competition.</p>
            <a className="text-link" href={site.links.application}>Apply to the team <Arrow /></a>
          </div>
        </div>
        <div className="studio-row studio-row--flip">
          <figure className="studio-art">
            <Image src={asset('/renders/studio-front.jpg')} alt="Studio render of the bike from the front right" width={2000} height={1500} />
          </figure>
          <div className="studio-copy">
            <h2 className="studio-title">Put your name on it</h2>
            <p>Your logo on a prototype racing motorcycle at a Grand Prix circuit, and first access to the students who built it.</p>
            <Link className="button button--primary" href="/sponsor/">View the sponsorship packet <Arrow /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
