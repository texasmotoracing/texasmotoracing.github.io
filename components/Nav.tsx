'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { site, asset, sections } from '@/data/site';

const Arrow = () => (
  <svg className="arrow" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
);

/** Fixed header: see-through over the hero, solid once the page scrolls (as on longhornbajaracing.com). */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header" data-scrolled={scrolled || open ? '' : undefined}>
      <div className="header-bar">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <Image src={asset('/logos/bike.png')} alt="" width={1172} height={451} priority />
          <span className="brand-text">
            <b>{site.name}</b>
            <small>UT Austin / MotoStudent</small>
          </span>
        </Link>
        <nav id="site-nav" className="site-nav" data-open={open ? '' : undefined} aria-label="Main">
          <ul>
            {sections.map(([href, label]) => (
              <li key={href}><Link href={href} onClick={() => setOpen(false)}>{label}</Link></li>
            ))}
          </ul>
          <a className="nav-cta" href={site.links.application}>Apply <Arrow /></a>
        </nav>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
          <span className="menu-toggle-icon" aria-hidden="true" />
        </button>
      </div>
      <div className="header-stripe" aria-hidden="true" />
    </header>
  );
}

export { Arrow };
