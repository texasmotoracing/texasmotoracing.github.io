import type { Metadata } from 'next';
import Examine from '@/components/Examine';
import Machine from '@/components/Machine';

export const metadata: Metadata = {
  title: 'The bike',
  description: 'The 2026–27 Texas Moto Racing bike from the master CAD: a 3D strip-down by system, blueprint drawings and the spec sheet.',
};

export default function Page() {
  return (
    <>
      <Examine />
      <Machine />
    </>
  );
}
