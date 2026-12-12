import Link from 'next/link';

import type { ComponentProps } from 'react';

import { cn } from '@/shared/lib/shadcn/utils';

const buttonClassName =
  ' cursor-pointer inline-flex items-center justify-center gap-2 rounded-sidebar lg:rounded-full bg-appSecondary shadow-shadowLight lg:shadow-none text-sm leading-5 font-semibold text-appPrimary transition-colors hover:bg-appTertiary';

type ButtonProps = ComponentProps<'button'> & {
  href?: undefined;
};

type ButtonLinkProps = ComponentProps<typeof Link>;

export function Button({ className, ...props }: ButtonProps | ButtonLinkProps) {
  const classes = cn(buttonClassName, className);

  if ('href' in props && props.href !== undefined) {
    return (
      <Link
        className={classes}
        {...props}
      />
    );
  }

  const { type = 'button', ...buttonProps } = props;

  return (
    <button
      type={type}
      className={classes}
      {...buttonProps}
    />
  );
}
