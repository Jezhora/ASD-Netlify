import Image from 'next/image';

type ProductImageProps = {
  src: string;
  alt: string;
};

export function ProductImage({ src, alt }: ProductImageProps) {
  return (
    <div className="bg-appProductCardImageBackground rounded-sidebar relative mt-3 aspect-[16/10] overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 280px, (min-width: 768px) 360px, 90vw"
        className="object-contain object-center"
      />
    </div>
  );
}
