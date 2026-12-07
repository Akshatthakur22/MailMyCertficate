import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/utils/cn';

interface BrandLogoProps {
  className?: string;
  priority?: boolean;
}

export function BrandLogo({ className, priority = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={cn('brand-logo inline-flex shrink-0', className)}
      aria-label="MailMyCertificate home"
    >
      <Image
        src="/logo.svg"
        alt="MailMyCertificate"
        width={180}
        height={29}
        priority={priority}
        className="h-7 w-auto"
      />
    </Link>
  );
}
