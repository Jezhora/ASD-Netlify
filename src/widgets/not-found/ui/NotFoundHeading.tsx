import { notFoundContent } from '../config/content';

export function NotFoundHeading() {
  return (
    <div className="flex max-w-3xl flex-col items-start gap-2 md:gap-3">
      <p className="text-textLight text-5xl leading-none font-extrabold tracking-[-2px] md:text-7xl lg:text-8xl">
        {notFoundContent.code}
      </p>
      <h1 className="decoration-appFooterIcon text-appPrimary text-3xl leading-9 font-extrabold tracking-[-0.8px] underline decoration-2 underline-offset-6 md:text-5xl md:leading-12 md:decoration-3 md:underline-offset-8 lg:text-6xl lg:leading-none lg:tracking-[-1.2px]">
        {notFoundContent.title}
      </h1>
      <p className="text-appProductCardDescriptionText max-w-2xl pt-1 text-base leading-6 md:pt-2 md:text-lg md:leading-7">
        {notFoundContent.description}
      </p>
    </div>
  );
}
