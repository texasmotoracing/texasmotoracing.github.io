import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Competition from '@/components/Competition';
import Showcase from '@/components/Showcase';
import Partners from '@/components/Partners';
import Gallery from '@/components/Gallery';

export const metadata: Metadata = {
  title: 'Competition',
  description: 'How MotoStudent works: one engine kit, eighteen months, a jury-graded industrial project and a race at MotorLand Aragón.',
};

export default function Page() {
  return (
    <>
      <PageHead kicker="IX MotoStudent International Competition · 2026–27" title="The competition" />
      <Competition />
      <Showcase />
      <Partners />
      <Gallery />
    </>
  );
}
