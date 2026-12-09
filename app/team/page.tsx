import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Team from '@/components/Team';
import Roster from '@/components/Roster';
import Identity from '@/components/Identity';

export const metadata: Metadata = {
  title: 'Team',
  description: 'The founding class of Texas Moto Racing: six subteams, the officers leading them, and the seats still open.',
};

export default function Page() {
  return (
    <>
      <PageHead kicker="2026–27 · Austin, Texas" title="The team" />
      <Team full />
      <Roster />
      <Identity />
    </>
  );
}
