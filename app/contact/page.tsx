import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Contact from '@/components/Contact';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Email Texas Moto Racing about joining, sponsorship, press or anything else.',
};

export default function Page() {
  return (
    <>
      <PageHead kicker="Contact" title="Get in touch" />
      <Contact heading="Two ways in" />
    </>
  );
}
