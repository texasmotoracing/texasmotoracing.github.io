import Link from 'next/link';
import { milestones } from '@/data/site';
import Countdown from '@/components/Countdown';
import { Arrow } from '@/components/Nav';

/** Upcoming regulation deadlines, laid out like the Baja site's calendar block. */
export default function Events() {
  const start = Math.max(0, milestones.findIndex((m) => m.current));
  const next = milestones.slice(start, start + 4);
  return (
    <section id="calendar" className="section section--alt">
      <div className="shell calendar-grid">
        <div className="section-intro">
          <h2 className="section-title">Upcoming deadlines</h2>
          <p className="section-lede">Set by the MS2627 competition regulations. Missing one costs points.</p>
          <div className="calendar-actions">
            <Link className="button button--ghost-dark" href="/calendar/">Full calendar page</Link>
            <Link className="button button--primary" href="/competition/">How the competition works <Arrow /></Link>
          </div>
        </div>
        <div className="calendar-panel">
          <div className="calendar-placeholder">
            <Countdown />
            <ol className="events-list">
              {next.map((m) => (
                <li key={m.article + m.what} className={m.current ? 'is-current' : undefined}>
                  <span className="when">{m.when}</span>
                  <span className="what">{m.what}</span>
                  <span className="art">Art. {m.article}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
