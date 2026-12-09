import Hero from '@/components/Hero';
import Clock from '@/components/Clock';
import Series from '@/components/Series';
import Examine from '@/components/Examine';
import Machine from '@/components/Machine';
import Showcase from '@/components/Showcase';
import Stripe from '@/components/Stripe';
import Team from '@/components/Team';
import Roster from '@/components/Roster';
import Updates from '@/components/Updates';
import Band from '@/components/Band';
import Paths from '@/components/Paths';
import Sponsors from '@/components/Sponsors';

export default function Page() {
  return (
    <>
      <Hero />
      <Clock />
      <Series />
      <Examine />
      <Machine />
      <Showcase />
      <Stripe />
      <Team lap="04" />
      <Roster lap="05" />
      <Updates />
      <Paths />
      <Band />
      <Sponsors lap="07" />
    </>
  );
}
