import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Subteams from '@/components/Subteams';
import Leadership from '@/components/Leadership';
import Identity from '@/components/Identity';

export const metadata: Metadata = {
  title: 'Team',
  description: 'The founding class of Texas Moto Racing: six subteams, the officers leading them, and the seats still open.',
};

export default function Page() {
  return (
    <>
      <PageHead kicker="The founding class" title="The team" />
      <Subteams heading="Six subteams, one bike" />
      <Leadership />
      <Identity />
    </>
  );
}
