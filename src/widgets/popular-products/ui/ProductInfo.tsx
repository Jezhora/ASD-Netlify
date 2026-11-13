import type { ReactNode } from 'react';

type ProductInfoProps = {
  title: string;
  description: string;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  children?: ReactNode;
};

export function ProductInfo({
  title,
  description,
  className = 'flex flex-col gap-1 py-2',
  titleClassName = 'text-appPrimary text-lg leading-6 font-bold',
  descriptionClassName = 'text-appProductCardDescriptionText text-xs leading-4',
  children,
}: ProductInfoProps) {
  return (
    <div className={className}>
      <h3 className={titleClassName}>{title}</h3>
      <p className={descriptionClassName}>{description}</p>
      {children}
    </div>
  );
}
