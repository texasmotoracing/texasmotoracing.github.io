'use client';
import { useEffect, useState } from 'react';
import { site } from '@/data/site';

const daysLeft = (iso: string) => Math.max(0, Math.ceil((new Date(iso).getTime() - Date.now()) / 86_400_000));

/**
 * Days until the next regulation deadline (site.nextDeadline). The static HTML shows a dash; the
 * browser fills in the number, so the built page never goes stale or disagrees with the visitor's clock.
 */
export default function Countdown({ compact = false }: { compact?: boolean }) {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setDays(daysLeft(site.nextDeadline.dueISO));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  const n = days === null ? '—' : String(days);
  if (compact) {
    return (
      <span className="countdown-compact">
        <span className="live" aria-hidden="true" />
        Next deadline: {site.nextDeadline.label.replace(/^MS1 Milestone \d+ — /, '')} · <b>{n}</b> days
      </span>
    );
  }
  return (
    <div className="countdown">
      <div className="countdown-num" role="timer" aria-label={days === null ? undefined : `${days} days to go`}>
        {n}<small>days</small>
      </div>
      <div>
        <div className="countdown-what">{site.nextDeadline.label}</div>
        <div className="note">{site.nextDeadline.dueText}</div>
      </div>
    </div>
  );
}
