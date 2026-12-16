import Image from 'next/image';

import { productLogos } from '../config/content';
import type { ProductBrand } from '../model/types';

type ProductLogoProps = {
  brand: ProductBrand;
};

export function ProductLogo({ brand }: ProductLogoProps) {
  const logo = productLogos[brand];

  return (
    <Image
      src={logo.src}
      alt=""
      width={logo.width}
      height={logo.height}
      className="h-4 w-auto shrink-0 md:h-[18px]"
    />
  );
}
