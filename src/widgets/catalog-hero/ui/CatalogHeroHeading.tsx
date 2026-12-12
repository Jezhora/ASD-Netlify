type CatalogHeroHeadingProps = {
  eyebrow: string;
  title: string;
};

export function CatalogHeroHeading({ eyebrow, title }: CatalogHeroHeadingProps) {
  return (
    <div className="flex max-w-full flex-col items-start md:gap-1 lg:gap-2">
      <p className="text-appPrimary text-base leading-7 font-normal tracking-[-0.8px] opacity-90 md:text-xl md:tracking-[-1.2px]">
        {eyebrow}
      </p>
      <h1 className="decoration-appFooterIcon text-appPrimary text-4xl leading-9 font-extrabold tracking-[-1px] underline decoration-2 underline-offset-6 md:text-6xl md:leading-13 md:tracking-[-1.2px] md:decoration-3 md:underline-offset-8 lg:text-8xl lg:leading-18 lg:tracking-[-1.8px] lg:decoration-4 lg:underline-offset-10">
        {title}
      </h1>
    </div>
  );
}
