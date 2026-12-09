'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { site, asset } from '@/data/site';
import { Arrow } from '@/components/Nav';

/**
 * Full-screen film hero, after longhornbajaracing.com: a looping render of the bike (public/film/, made from
 * the master CAD), the name and two buttons. Left alone for a few seconds, the copy steps aside and the team
 * name fills the bottom of the frame.
 */
export default function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [shown, setShown] = useState(false);
  const [resting, setResting] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    // No autoplaying film for people who asked for less motion, or on data saver.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || save) { setStill(true); return; }
    const v = video.current;
    v?.play().catch(() => setStill(true));
    let t = window.setTimeout(() => setResting(true), 7000);
    const wake = () => { setResting(false); window.clearTimeout(t); t = window.setTimeout(() => setResting(true), 7000); };
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('pointermove', wake, { passive: true });
    return () => { window.clearTimeout(t); window.removeEventListener('scroll', wake); window.removeEventListener('pointermove', wake); };
  }, []);

  const toggle = () => {
    const v = video.current; if (!v) return;
    if (v.paused) { v.play(); setPaused(false); } else { v.pause(); setPaused(true); }
  };

  return (
    <section
      className="film"
      id="top"
      aria-labelledby="hero-title"
      data-resting={resting && !paused ? '' : undefined}
      data-still={still ? '' : undefined}
    >
      <div className="film-media" data-shown={shown ? '' : undefined} aria-hidden="true">
        <video
          ref={video}
          className="film-video"
          muted
          loop
          playsInline
          preload="auto"
          poster={asset('/film/hero-poster.jpg')}
          onPlaying={() => setShown(true)}
        >
          <source src={asset('/film/hero-720.mp4')} type="video/mp4" media="(max-width: 900px)" />
          <source src={asset('/film/hero.mp4')} type="video/mp4" />
        </video>
        <div
          className="film-cover"
          style={{ ['--poster' as string]: `url(${asset('/film/hero-poster.jpg')})`, ['--poster-tall' as string]: `url(${asset('/film/hero-poster-tall.jpg')})` }}
        />
      </div>
      <div className="film-shade" aria-hidden="true" />
      <div className="shell film-inner">
        <div className="film-copy">
          <h1 id="hero-title" className="film-title">
            {site.name.split(' ').map((w) => <span key={w} className="film-word">{w} </span>)}
          </h1>
          <p className="film-sub">MotoStudent at {site.university}</p>
          <div className="film-actions">
            <a className="button button--primary" href={site.links.application}>Join the Team <Arrow /></a>
            <Link className="button button--ghost" href="/sponsor/">Become a Sponsor</Link>
          </div>
        </div>
        <p className="film-mark" aria-hidden="true">{site.name}</p>
      </div>
      <div className="shell film-foot">
        <a className="scroll-cue" href="#bike">
          <span className="scroll-cue-label">Explore the bike</span>
          <span className="scroll-cue-ring" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 3v9M4.5 8.5 8 12l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
          </span>
        </a>
        {!still && (
          <button type="button" className="film-pause" onClick={toggle} aria-label={paused ? 'Play the background film' : 'Pause the background film'}>
            {paused
              ? <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5v9l7-4.5z" fill="currentColor" /></svg>
              : <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5v9M11 3.5v9" stroke="currentColor" strokeWidth="2" /></svg>}
          </button>
        )}
      </div>
      {site.artist && <p className="hero-credit">Illustration: {site.artist}</p>}
    </section>
  );
}
