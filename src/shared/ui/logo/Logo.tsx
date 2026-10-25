import Image from 'next/image';
import Link from 'next/link';

import { cn } from '@/shared/lib/shadcn/utils';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn('inline-flex shrink-0 items-center rounded-full', className)}
    >
      <Image
        src="/logo.png"
        alt="ACA"
        width={335}
        height={112}
        loading="eager"
        className="h-auto w-23.75 md:w-30 lg:w-42"
      />
    </Link>
  );
}
