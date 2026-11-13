import Image from 'next/image';

import { type ProductBrand as ProductBrandId, productBrands } from '../model/types';

type ProductBrandProps = {
  brand: ProductBrandId;
};

export function ProductBrand({ brand }: ProductBrandProps) {
  const { label, imageSrc, width, height } = productBrands[brand];

  return (
    <Image
      src={imageSrc}
      alt={label}
      width={width}
      height={height}
      className="h-5 w-auto"
    />
  );
}
