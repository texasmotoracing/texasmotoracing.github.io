'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { site, asset } from '@/data/site';

/**
 * Home-page opener: the headline over a looping film of the bike, rendered from the master CAD
 * (public/film/). Visitors who ask for less motion, or are on data saver, get the still frame.
 */
export default function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || save) { setStill(true); return; }
    video.current?.play().catch(() => setStill(true));
  }, []);

  const toggle = () => {
    const v = video.current; if (!v) return;
    if (v.paused) { v.play(); setPaused(false); } else { v.pause(); setPaused(true); }
  };

  return (
    <header className="hero" id="top">
      <div className="hero-art" aria-hidden="true" style={{ ['--poster' as string]: `url(${asset('/film/hero-poster.jpg')})` }}>
        {!still && (
          <video ref={video} muted loop playsInline preload="auto" poster={asset('/film/hero-poster.jpg')}>
            <source src={asset('/film/hero-720.mp4')} type="video/mp4" media="(max-width: 900px)" />
            <source src={asset('/film/hero.mp4')} type="video/mp4" />
          </video>
        )}
      </div>
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-stripes" aria-hidden="true" />
      <div className="wrap">
        <div className="hero-copy">
          <p className="eyebrow">{site.edition}</p>
          <h1>Texas builds<br />a <em>race bike.</em></h1>
          <p className="lede">
            {site.name} is {site.tagline}. Eighteen months to design, manufacture and race a prototype
            competition motorcycle — finishing on track at MotorLand Aragón, a FIM Grand Prix circuit in Spain.
          </p>
          <p className="lede">Teams from nineteen countries raced the last edition. No Texas university ever has.</p>
          <div className="btns">
            <Link className="btn" href="/join/">Join the founding class</Link>
            <Link className="btn ghost" href="/sponsor/">Sponsor the build</Link>
          </div>
        </div>
      </div>
      {!still && (
        <button type="button" className="hero-pause" onClick={toggle} aria-label={paused ? 'Play the background film' : 'Pause the background film'}>
          {paused
            ? <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5v9l7-4.5z" fill="currentColor" /></svg>
            : <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5v9M11 3.5v9" stroke="currentColor" strokeWidth="2" /></svg>}
        </button>
      )}
    </header>
  );
}
