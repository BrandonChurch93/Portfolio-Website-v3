import type { Metadata } from 'next';
import { StandIn } from './StandIn';

export const metadata: Metadata = { title: 'The Contact page, its scene' };

export default function LabContactScene() {
  return <StandIn />;
}
