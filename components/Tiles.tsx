import Image from 'next/image';
import Link from 'next/link';
import { tiles, photos, asset } from '@/data/site';

/** Home-page index: one tile per page, so nobody has to scroll through everything to find it. */
export default function Tiles() {
  return (
    <section id="pages" aria-labelledby="pages-title">
      <div className="wrap">
        <p className="eyebrow">Pick a page</p>
        <h2 id="pages-title">Where to next</h2>
        <div className="tiles">
          {tiles.map((t, n) => {
            const photo = photos.find((p) => p.src === t.image);
            return (
              <Link key={t.href} href={t.href} className={`tile${t.wide ? ' tile--wide' : ''}`}>
                <Image src={asset(t.image)} alt="" fill sizes={t.wide ? '(max-width: 900px) 100vw, 66vw' : '(max-width: 900px) 100vw, 33vw'} />
                <span className="tile-shade" aria-hidden="true" />
                <span className="tile-body">
                  <span className="lap">{String(n + 1).padStart(2, '0')}</span>
                  <span className="tile-title">{t.title}</span>
                  <span className="tile-blurb">{t.blurb}</span>
                  <span className="tile-go">{t.cta} →</span>
                </span>
                {photo && <span className="tile-credit">{photo.credit}</span>}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
