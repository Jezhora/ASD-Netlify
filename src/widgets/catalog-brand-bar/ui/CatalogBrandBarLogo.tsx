import Image from 'next/image';

type CatalogBrandBarLogoProps = {
  src: string;
  width: number;
  height: number;
};

export function CatalogBrandBarLogo({
  src,
  width,
  height,
}: CatalogBrandBarLogoProps) {
  return (
    <Image
      src={src}
      alt=""
      width={width}
      height={height}
      className="h-4 w-auto md:h-5"
    />
  );
}
