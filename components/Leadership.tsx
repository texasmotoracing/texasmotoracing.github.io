import Image from 'next/image';
import { site, leadership, asset } from '@/data/site';

const initials = (name: string) => {
  const words = name.split(' ').filter((w) => !/^(dr|prof|mr|ms|mrs|jr|sr|ii|iii|iv)\.?$/i.test(w));
  return (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : '')).toUpperCase();
};

type Person = (typeof leadership)[number];

function Member({ m }: { m: Person }) {
  return (
    <li className="member">
      <div className="member-photo">
        {m.photo ? <Image src={asset(m.photo)} alt="" width={400} height={500} /> : <span className="member-initials">{initials(m.name)}</span>}
      </div>
      <p className="member-name">{m.name}</p>
      <p className="member-role">{m.role}</p>
    </li>
  );
}

export default function Leadership() {
  const filled = leadership.filter((m) => m.name);
  const officers = filled.filter((m) => !/tutor/i.test(m.role));
  const tutors = filled.filter((m) => /tutor/i.test(m.role));
  const open = leadership.filter((m) => !m.name);
  return (
    <section id="members" className="section">
      <div className="shell">
        <div className="section-intro"><h2 className="section-title">Team leadership</h2></div>
        <h3 className="members-heading">Officers</h3>
        <ul className="members members--lead">{officers.map((m) => <Member key={m.role} m={m} />)}</ul>
        {tutors.length > 0 && (
          <>
            <h3 className="members-heading">Faculty tutor</h3>
            <ul className="members members--lead">{tutors.map((m) => <Member key={m.role} m={m} />)}</ul>
          </>
        )}
        {open.length > 0 && (
          <>
            <h3 className="members-heading">Subteam leads</h3>
            <ul className="members">
              {open.map((m) => (
                <li key={m.role} className="member member--open">
                  <a className="member-photo" href={site.links.application} aria-label={`Apply for ${m.role}`}>
                    <span className="member-initials">Open</span>
                  </a>
                  <p className="member-name">{m.role.replace(/ lead$/, '')}</p>
                  <p className="member-role"><a href={site.links.application}>Apply for this lead role</a></p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
