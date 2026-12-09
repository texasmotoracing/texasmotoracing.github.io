import Hero from '@/components/Hero';
import Examine from '@/components/Examine';
import Dimensions from '@/components/Dimensions';
import Studio from '@/components/Studio';
import About from '@/components/About';
import Subteams from '@/components/Subteams';
import Leadership from '@/components/Leadership';
import Sponsors from '@/components/Sponsors';
import Updates from '@/components/Updates';
import Events from '@/components/Events';
import Contact from '@/components/Contact';

/** One long page in the same order as longhornbajaracing.com. */
export default function Page() {
  return (
    <>
      <Hero />
      <Examine />
      <Dimensions />
      <Studio />
      <About />
      <Subteams />
      <Leadership />
      <Sponsors />
      <Updates />
      <Events />
      <Contact />
    </>
  );
}
