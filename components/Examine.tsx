'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { examine, asset } from '@/data/site';

type Stage = {
  resize: (w: number, h: number) => void;
  render: (s?: number) => void;
  callouts: (s: number) => { label: string; x: number; y: number; opacity: number }[];
  start: () => void;
  stop: () => void;
  dispose: () => void;
};

const MAX_CALLOUTS = 4;

/**
 * "Strip it down": the master CAD model on a sticky 3D stage. Scrolling turns the camera, pulls the bike
 * apart, calls out the parts of each system and bolts it back together, while the telemetry rail tracks
 * which system is on screen. Without WebGL (or with reduced motion) it shows a still render instead.
 */
export default function Examine() {
  const track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const callRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rail = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'still'>('loading');

  useEffect(() => {
    const el = track.current; const cv = canvas.current;
    if (!el || !cv) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })();
    if (reduce || !gl) { setState('still'); return; }

    let stage: Stage | null = null; let disposed = false; let visible = false;
    const progress = () => {
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      return Math.min(1, Math.max(0, -r.top / Math.max(1, span))) * (examine.cameras.length - 1);
    };
    const paint = () => {
      if (!stage) return;
      const s = progress();
      stage.render(s);
      // telemetry rail: screens 2..6 are the five chapters
      const r = rail.current;
      if (r) {
        const active = Math.round(s) - 2;
        r.querySelectorAll('li').forEach((li, i) => li.toggleAttribute('data-on', i === active));
        r.style.setProperty('--p', String(s / (examine.cameras.length - 1)));
      }
      const cs = stage.callouts(s);
      callRefs.current.forEach((node, i) => {
        if (!node) return;
        const c = cs[i];
        if (!c) { node.style.opacity = '0'; return; }
        node.style.opacity = String(c.opacity);
        node.style.transform = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0)`;
        node.toggleAttribute('data-flip', c.x > window.innerWidth * 0.72);
        const t = node.querySelector('.stage-callout-text');
        if (t && t.textContent !== c.label) t.textContent = c.label;
      });
    };
    const size = () => { stage?.resize(cv.clientWidth, cv.clientHeight); paint(); };

    // three.js only loads when the section is about to come into view.
    const io = new IntersectionObserver(async ([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !stage) {
        try {
          const { createBikeStage } = await import('@/lib/bikeStage');
          if (disposed) return;
          stage = (await createBikeStage(cv, {
            url: asset('/models/tmr_bike.glb'),
            cameras: examine.cameras,
            chapters: examine.chapters,
          })) as Stage;
          if (disposed) { stage.dispose(); return; }
          size(); setState('ready');
        } catch {
          setState('still'); return;
        }
      }
      if (stage) (visible ? stage.start() : stage.stop());
    }, { rootMargin: '600px 0px' });
    io.observe(el);

    let frame = 0;
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; paint(); }); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', size);
    // the idle sway re-renders the model; keep callouts glued to it
    const tick = window.setInterval(() => { if (visible) paint(); }, 66);
    return () => {
      disposed = true; io.disconnect(); window.clearInterval(tick);
      window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', size);
      stage?.dispose();
    };
  }, []);

  return (
    <div className="scene-track" ref={track}>
      <div className="stage" data-state={state}>
        <div className="stage-glow" />
        <div className="stage-canvas"><canvas ref={canvas} /></div>
        {state === 'still' && (
          <div className="stage-still">
            <Image src={asset('/renders/studio-front.jpg')} alt="Render of the 2026–27 Texas Moto Racing bike" width={2000} height={1500} />
          </div>
        )}
        <div className="hud" ref={rail} aria-hidden="true">
          <p className="hud-head">TMR-26 · Systems</p>
          <ol>{examine.chapters.map((c, n) => <li key={c.team}><span>{String(n + 1).padStart(2, '0')}</span>{c.team}</li>)}</ol>
          <div className="hud-bar"><i /></div>
        </div>
        <div aria-hidden="true">
          {Array.from({ length: MAX_CALLOUTS }, (_, i) => (
            <div key={i} className="stage-callout" ref={(n: HTMLDivElement | null) => { callRefs.current[i] = n; }}>
              <span className="stage-callout-dot" />
              <span className="stage-callout-line" />
              <span className="stage-callout-text" />
            </div>
          ))}
        </div>
      </div>
      <section id="bike" className="examine" aria-labelledby="bike-title">
        <div className="examine-open">
          <div className="wrap">
            <p className="eyebrow"><span className="lap">02</span>{examine.kicker}</p>
            <h2 id="bike-title">{examine.title}</h2>
            <p className="lede">The 2026–27 bike, straight out of our master CAD assembly. Keep scrolling and it comes apart one system at a time.</p>
          </div>
        </div>
        <div className="examine-beat">
          <div className="wrap"><p className="beat">{examine.beat}</p></div>
        </div>
        <ol className="chapters">
          {examine.chapters.map((c, n) => (
            <li key={c.team} className="chapter">
              <div className="wrap">
                <article className="chapter-card" aria-labelledby={`chapter-${c.team.toLowerCase()}`}>
                  <p className="chapter-team"><span>{String(n + 1).padStart(2, '0')} / {String(examine.chapters.length).padStart(2, '0')}</span>{c.team}</p>
                  <h3 id={`chapter-${c.team.toLowerCase()}`}>{c.title}</h3>
                  <p>{c.text}</p>
                </article>
              </div>
            </li>
          ))}
        </ol>
        <div className="examine-close">
          <div className="wrap"><p className="beat">{examine.close}</p></div>
        </div>
      </section>
    </div>
  );
}
