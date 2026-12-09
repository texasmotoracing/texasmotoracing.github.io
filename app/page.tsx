import Hero from '@/components/Hero';
import Clock from '@/components/Clock';
import Tiles from '@/components/Tiles';
import Updates from '@/components/Updates';

/** A short front page: the film, the countdown, and a tile for each page. */
export default function Page() {
  return (
    <>
      <Hero />
      <Clock />
      <Tiles />
      <Updates />
    </>
  );
}
