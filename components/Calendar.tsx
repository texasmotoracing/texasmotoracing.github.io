import { milestones } from '@/data/site';

export default function Calendar() {
  return (
    <section id="calendar" className="section">
      <div className="shell">
        <h2 className="section-title">Every deadline, already set</h2>
        <p className="section-lede">
          None of these dates are ours to move. They come straight from the MS2627 competition regulations,
          and missing one carries a penalty.
        </p>
        <div className="tablewrap">
          <table>
            <thead><tr><th>Window</th><th>Deliverable</th><th>Article</th><th>Status</th></tr></thead>
            <tbody>
              {milestones.map((m) => (
                <tr key={m.article + m.what} className={m.current ? 'is-current' : m.done ? 'is-done' : undefined}>
                  <td className="when">{m.when}</td>
                  <td>{m.what}</td>
                  <td className="art">{m.article}</td>
                  <td>{m.current ? <span className="badge">Up next</span> : m.done ? 'Submitted' : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
