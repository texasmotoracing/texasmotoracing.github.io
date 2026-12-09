'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { site, asset, sections } from '@/data/site';

const Arrow = () => (
  <svg className="arrow" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
);

/** Sticky pit-wall header: the bike wordmark, the pages, and the application button. */
export default function Nav() {
  const [open, setOpen] = useState(false);
  // trailingSlash is on, but normalise anyway so matching never depends on it.
  const path = (usePathname() || '/').replace(/\/?$/, '/');

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="nav">
      <div className="wrap nav-bar">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <Image src={asset('/logos/bike.png')} alt="" width={1172} height={451} priority />
          <b>{site.name}</b>
        </Link>
        <nav id="site-nav" className="nav-links" data-open={open ? '' : undefined} aria-label="Main">
          <ul>
            {sections.map(([href, label]) => (
              <li key={href}>
                <Link className="lnk" href={href} aria-current={path === href ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>
              </li>
            ))}
          </ul>
          <a className="btn btn-sm" href={site.links.application}>Apply <Arrow /></a>
        </nav>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
          <span className="menu-toggle-icon" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

export { Arrow };
