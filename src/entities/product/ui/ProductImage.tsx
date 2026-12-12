import Image from 'next/image';

type ProductImageProps = {
  src: string;
  alt: string;
  origin: string;
};

export function ProductImage({ src, alt, origin }: ProductImageProps) {
  return (
    <div className="border-appBorderMobile bg-appProductCardImageBackground rounded-highlight relative mt-1 h-75 overflow-hidden border md:h-60 lg:h-51">
      <div className="absolute inset-0 mx-3 mt-16 mb-11">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 202px, (min-width: 768px) 280px, 70vw"
          className="object-cover object-center"
        />
      </div>
      <span className="bg-appProductCardImageBackgroundSecondary text-appProductCardDescriptionText rounded-footerMobile absolute bottom-2 left-2 px-2 py-0.5 text-[10px] leading-3.75">
        {origin}
      </span>
    </div>
  );
}
