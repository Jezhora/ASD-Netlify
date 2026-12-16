import { cabinetFeatures, cabinetMobileFeatures } from '../config/content';
import {
  cabinetFeatureIcons,
  cabinetMobileFeatureIcons,
  cabinetTabletFeatureIcons,
} from './cabinetFeatureIcons';
import { CabinetFeature } from './index';

type CabinetFeaturesProps = {
  variant?: 'card' | 'pill' | 'row';
};

const cabinetFeatureLists = {
  card: { items: cabinetFeatures, icons: cabinetFeatureIcons },
  pill: { items: cabinetFeatures, icons: cabinetTabletFeatureIcons },
  row: { items: cabinetMobileFeatures, icons: cabinetMobileFeatureIcons },
} as const;

export function CabinetFeatures({ variant = 'card' }: CabinetFeaturesProps) {
  const { items, icons } = cabinetFeatureLists[variant];

  return (
    <ul
      className={
        variant === 'pill'
          ? 'flex flex-wrap gap-2.5 pt-2'
          : variant === 'row'
            ? 'mb-6 flex flex-col gap-2.5'
            : 'grid gap-4 pt-3 md:grid-cols-3'
      }
    >
      {items.map((item) => {
        const Icon = icons[item.id];

        return (
          <li key={item.id}>
            <CabinetFeature
              title={item.title}
              description={'description' in item ? item.description : undefined}
              icon={Icon}
              variant={variant}
            />
          </li>
        );
      })}
    </ul>
  );
}
