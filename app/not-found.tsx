import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="page-head on-dark" id="not-found">
      <div className="shell">
        <p className="kicker">404 · Off track</p>
        <h1>This page ran wide</h1>
        <p className="lede">The address may have changed. Everything on the site is one click from here.</p>
        <div className="btns">
          <Link className="btn" href="/">Back to the pits</Link>
          <Link className="btn btn-ghost" href="/contact/">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
