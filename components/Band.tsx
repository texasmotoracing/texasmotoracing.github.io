import Image from 'next/image';
import Link from 'next/link';
import { site, asset } from '@/data/site';

/** Orange sponsor band with a studio render of the bike. */
export default function Band() {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`${site.name} sponsorship`)}`;
  return (
    <section className="band" aria-labelledby="band-title">
      <div className="wrap">
        <div>
          <p className="eyebrow">Sponsorship · 2026–27</p>
          <h2 id="band-title">Put your name<br />on the first one.</h2>
          <p>
            Your logo on a prototype racing motorcycle at a Grand Prix circuit, and first access to the students
            who built it. Machining, stock, composites and software count too — at full market value.
          </p>
          <div className="btns">
            <Link className="btn" href="/sponsor/">See the packet</Link>
            <a className="btn ghost" href={mailto}>Email the team</a>
          </div>
        </div>
        <figure className="band-art">
          <Image src={asset('/renders/studio-front.jpg')} alt="Studio render of the 2026–27 bike from the front right" width={2000} height={1500} />
        </figure>
      </div>
    </section>
  );
}
