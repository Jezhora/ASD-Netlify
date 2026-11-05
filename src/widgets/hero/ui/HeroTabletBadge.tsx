import { heroTabletContent } from '../config/content';
import { HeroBadge } from './HeroBadge';

export function HeroTabletBadge() {
  return (
    <HeroBadge
      label={heroTabletContent.eyebrow}
      className="gap-2 px-3 uppercase"
    />
  );
}
