import { heroMobileContent } from '../config/content';
import { HeroBadge } from './HeroBadge';

export function HeroMobileBadge() {
  return (
    <HeroBadge
      label={heroMobileContent.eyebrow}
      className="mb-3 gap-1.5 px-2.5"
    />
  );
}
