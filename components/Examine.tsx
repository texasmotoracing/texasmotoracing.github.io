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
 * "The bike, taken apart": a sticky 3D stage behind full-height chapters, as on longhornbajaracing.com.
 * Scrolling through the section turns the camera, takes the bike apart, points out the parts of each
 * system, and puts it back together. Without WebGL (or with reduced motion) it shows a still render instead.
 */
export default function Examine() {
  const track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const callRefs = useRef<(HTMLDivElement | null)[]>([]);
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
      <section id="bike" className="examine on-dark" aria-labelledby="bike-title">
        <div className="examine-open">
          <div className="shell">
            <p className="examine-kicker">{examine.kicker}</p>
            <h2 id="bike-title" className="display">{examine.title}</h2>
          </div>
        </div>
        <div className="examine-beat">
          <div className="shell"><p className="display display--sm">{examine.beat}</p></div>
        </div>
        <ol className="chapters">
          {examine.chapters.map((c) => (
            <li key={c.team} className="chapter">
              <div className="shell">
                <article className="chapter-copy" aria-labelledby={`chapter-${c.team.toLowerCase()}`}>
                  <p className="chapter-team">{c.team}</p>
                  <h3 id={`chapter-${c.team.toLowerCase()}`} className="chapter-title">{c.title}</h3>
                  <p className="chapter-text">{c.text}</p>
                </article>
              </div>
            </li>
          ))}
        </ol>
        <div className="examine-close">
          <div className="shell"><p className="display display--sm">{examine.close}</p></div>
        </div>
      </section>
    </div>
  );
}
