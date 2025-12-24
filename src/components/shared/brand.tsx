import { Logo } from '@/components/shared/logo';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface BrandProps {
  href?: string;
  showName?: boolean;
  logoSize?: 'sm' | 'md' | 'lg';
  className?: string;
}

const logoSizes = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
};

export function Brand({
  href = '/',
  showName = true,
  logoSize = 'lg',
  className,
}: BrandProps) {
  const content = (
    <>
      <Logo
        className={cn(
          logoSizes[logoSize],
          'text-neutral-900 dark:text-white'
        )}
      />
      {showName && (
        <span className="text-lg font-semibold text-neutral-900 dark:text-white">
          {siteConfig.name}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cn('flex items-center gap-2', className)}>
        {content}
      </Link>
    );
  }

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {content}
    </div>
  );
}
